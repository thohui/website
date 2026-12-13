export interface Project {
	title: string;
	description: string;
	url: string;
	technologies: string[];
}

export const ONGOING_PROJECTS: Project[] = [
	{
		title: "ResoDNS",
		description:
			"Self hostable DNS server with a focus on security and privacy.",
		url: "https://github.com/thohui/reso-dns",
		technologies: ["Rust", "Typescript", "React", "SQLite", "Docker"],
	},
	{
		title: "drop",
		description: "A Wayland background daemon",
		url: "https://github.com/thohui/drop",
		technologies: ["Rust", "Wayland"],
	},
];
