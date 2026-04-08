/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	eslint: {
		ignoreDuringBuilds: true,
	},
	async redirects() {
		return [
			{
				source: "/qaziwahid",
				destination: "/qazi-wahid",
				permanent: false,
			},
		];
	},
};

export default nextConfig;
