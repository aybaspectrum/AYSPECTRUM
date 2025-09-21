import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import { readFile } from 'fs/promises';
import path from 'path';

interface ExtractedData {
  personal?: {
    name?: string;
    title?: string;
    summary?: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  experience?: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
    location?: string;
  }>;
  education?: Array<{
    institution: string;
    degree: string;
    year: string;
    location?: string;
  }>;
  skills?: string[];
  projects?: Array<{
    title: string;
    description: string;
    technologies?: string[];
    url?: string;
  }>;
  contact?: {
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

export async function extractDataFromFile(file: { 
  id: string; 
  fileName: string; 
  fileType: string; 
  filePath: string; 
}): Promise<ExtractedData> {
  const fullPath = path.join(UPLOAD_DIR, file.filePath);
  console.log('Extracting from file:', file.fileName);
  console.log('File path from DB:', file.filePath);
  console.log('Full path constructed:', fullPath);
  console.log('Upload directory:', UPLOAD_DIR);

  switch (file.fileType) {
    case 'pdf':
      return await extractFromPDF(fullPath);
    case 'doc':
    case 'docx':
      return await extractFromWord(fullPath);
    case 'xls':
    case 'xlsx':
      return await extractFromExcel(fullPath);
    default:
      throw new Error(`Unsupported file type: ${file.fileType}`);
  }
}

async function extractFromPDF(filePath: string): Promise<ExtractedData> {
  try {
    // Skip PDF processing during build
    if (typeof window === 'undefined' && process.env.NODE_ENV === 'production') {
      console.log('PDF processing skipped during build');
      return { 
        personal: { name: '', title: '', email: '', phone: '' },
        contact: { email: '', phone: '' },
        skills: [],
        experience: [],
        education: []
      };
    }

    // Dynamic import to avoid build-time issues
    const pdf = (await import('pdf-parse')).default;
    const buffer = await readFile(filePath);
    const data = await pdf(buffer);
    const text = data.text;

    return parseTextContent(text);
  } catch (error) {
    console.error('PDF extraction error:', error);
    return {};
  }
}

async function extractFromWord(filePath: string): Promise<ExtractedData> {
  try {
    const buffer = await readFile(filePath);
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value;

    return parseTextContent(text);
  } catch (error) {
    console.error('Word extraction error:', error);
    return {};
  }
}

async function extractFromExcel(filePath: string): Promise<ExtractedData> {
  try {
    const buffer = await readFile(filePath);
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    
    let extractedData: ExtractedData = {};
    
    // Process each sheet
    workbook.SheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      if (worksheet) {
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        // Convert to text for parsing
        const text = jsonData.map((row: any) => 
          Array.isArray(row) ? row.join(' ') : ''
        ).join('\n');
        
        const sheetData = parseTextContent(text);
        extractedData = mergeExtractedData(extractedData, sheetData);
      }
    });

    return extractedData;
  } catch (error) {
    console.error('Excel extraction error:', error);
    return {};
  }
}

function parseTextContent(text: string): ExtractedData {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  const extractedData: ExtractedData = {
    personal: {},
    experience: [],
    education: [],
    skills: [],
    projects: [],
    contact: {}
  };

  // Extract email
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const emails = text.match(emailRegex);
  if (emails && emails.length > 0) {
    extractedData.personal!.email = emails[0];
    extractedData.contact!.email = emails[0];
  }

  // Extract phone numbers
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  const phones = text.match(phoneRegex);
  if (phones && phones.length > 0) {
    extractedData.personal!.phone = phones[0];
    extractedData.contact!.phone = phones[0];
  }

  // Extract name (usually first line or near contact info)
  if (lines.length > 0) {
    const firstLine = lines[0];
    // Check if first line looks like a name (not too long, contains spaces, no special chars)
    if (firstLine && firstLine.length < 50 && firstLine.includes(' ') && !/[@\d]/.test(firstLine)) {
      extractedData.personal!.name = firstLine;
    }
  }

  // Extract skills (look for skills section)
  const skillsSection = findSection(text, ['skills', 'technical skills', 'competencies']);
  if (skillsSection) {
    const skills = extractSkills(skillsSection);
    extractedData.skills = skills;
  }

  // Extract experience (look for experience/work history section)
  const experienceSection = findSection(text, ['experience', 'work experience', 'employment', 'work history']);
  if (experienceSection) {
    extractedData.experience = extractExperience(experienceSection);
  }

  // Extract education
  const educationSection = findSection(text, ['education', 'academic background', 'qualifications']);
  if (educationSection) {
    extractedData.education = extractEducation(educationSection);
  }

  // Extract summary/objective
  const summarySection = findSection(text, ['summary', 'objective', 'profile', 'about']);
  if (summarySection) {
    extractedData.personal!.summary = summarySection.split('\n').slice(1, 4).join(' ').trim();
  }

  return extractedData;
}

function findSection(text: string, keywords: string[]): string | null {
  const lines = text.split('\n');
  let sectionStart = -1;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line && keywords.some(keyword => line.toLowerCase().includes(keyword))) {
      sectionStart = i;
      break;
    }
  }
  
  if (sectionStart === -1) return null;
  
  // Find section end (next section or end of document)
  let sectionEnd = lines.length;
  for (let i = sectionStart + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line && line.toLowerCase().match(/^(experience|education|skills|projects|contact|summary|objective)/)) {
      sectionEnd = i;
      break;
    }
  }
  
  return lines.slice(sectionStart, sectionEnd).join('\n');
}

function extractSkills(text: string): string[] {
  const lines = text.split('\n').filter(line => line.trim());
  const skills: string[] = [];
  
  lines.forEach(line => {
    // Skip header line
    if (line.toLowerCase().includes('skill')) return;
    
    // Split by common delimiters
    const lineSkills = line.split(/[,•·\-\|]/)
      .map(skill => skill.trim())
      .filter(skill => skill && skill.length > 1 && skill.length < 30);
    
    skills.push(...lineSkills);
  });
  
  return [...new Set(skills)]; // Remove duplicates
}

function extractExperience(text: string): Array<{
  company: string;
  position: string;
  duration: string;
  description: string;
}> {
  const experiences: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }> = [];
  
  const lines = text.split('\n').filter(line => line.trim());
  let currentExp: any = {};
  
  lines.forEach((line, index) => {
    if (line.toLowerCase().includes('experience')) return; // Skip header
    
    // Look for date patterns (company/position lines often have dates)
    const dateMatch = line.match(/(\d{4}|\d{1,2}\/\d{4}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i);
    
    if (dateMatch && line.length < 100) {
      // This might be a position/company line
      if (Object.keys(currentExp).length > 0) {
        experiences.push(currentExp);
      }
      
      currentExp = {
        company: '',
        position: '',
        duration: line.includes(dateMatch[0]) ? line : '',
        description: ''
      };
      
      // Try to extract company and position
      const parts = line.split(/[-–—|]/).map(p => p.trim());
      if (parts.length >= 2) {
        currentExp.position = parts[0];
        currentExp.company = parts[1];
      } else {
        currentExp.company = line.replace(dateMatch[0], '').trim();
      }
    } else if (Object.keys(currentExp).length > 0) {
      // Add to description
      currentExp.description += (currentExp.description ? ' ' : '') + line;
    }
  });
  
  if (Object.keys(currentExp).length > 0) {
    experiences.push(currentExp);
  }
  
  return experiences;
}

function extractEducation(text: string): Array<{
  institution: string;
  degree: string;
  year: string;
}> {
  const education: Array<{
    institution: string;
    degree: string;
    year: string;
  }> = [];
  
  const lines = text.split('\n').filter(line => line.trim());
  
  lines.forEach(line => {
    if (line.toLowerCase().includes('education')) return; // Skip header
    
    const yearMatch = line.match(/(\d{4})/);
    if (yearMatch && line.length < 150) {
      const year = yearMatch[0];
      const cleanLine = line.replace(year, '').trim();
      
      const parts = cleanLine.split(/[-–—|,]/).map(p => p.trim()).filter(p => p);
      
      education.push({
        institution: parts.length > 1 ? (parts[1] || '') : (parts[0] || ''),
        degree: parts.length > 1 ? (parts[0] || '') : '',
        year: year
      });
    }
  });
  
  return education;
}

function mergeExtractedData(existing: ExtractedData, newData: ExtractedData): ExtractedData {
  return {
    personal: { ...existing.personal, ...newData.personal },
    experience: [...(existing.experience || []), ...(newData.experience || [])],
    education: [...(existing.education || []), ...(newData.education || [])],
    skills: [...new Set([...(existing.skills || []), ...(newData.skills || [])])],
    projects: [...(existing.projects || []), ...(newData.projects || [])],
    contact: { ...existing.contact, ...newData.contact }
  };
}