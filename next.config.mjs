/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	eslint: {
		ignoreDuringBuilds: true,
	},
	async redirects() {
		return [
			{
				source: "/instafolio",
				destination: "/instafolio/landing",
				permanent: false,
			},
			{
				source: "/instafolio/embed-info",
				destination: "/instafolio/version-kaz",
				permanent: false,
			},
			{
				source: "/instafolio/view",
				destination: "/instafolio/version-kaz",
				permanent: false,
			},
			{
				source: "/admin/portfolio",
				destination: "/instafolio/edit",
				permanent: false,
			},
			{
				source: "/portfolio/custom",
				destination: "/instafolio/version-n1",
				permanent: false,
			},
			{
				source: "/qaziwahid",
				destination: "/qazi-wahid",
				permanent: false,
			},
		];
	},
};

export default nextConfig;
