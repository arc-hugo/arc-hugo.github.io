import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/arc-hugo",
        linkTitle: `Follow Me on Github`,
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:hugobarral47@gmail.com",
        linkTitle: `Send an email to Hugo`,
        isActive: true,
    },
    {
        name: "Google Scholar",
        href: "https://scholar.google.com/citations?user=t2gksEIAAAAJ",
        linkTitle: `Hugo Barral on Google Scholar`,
        isActive: true,
    },
    {
        name: "ORCID",
        href: "https://orcid.org/0009-0000-4160-7050",
        linkTitle: `Hugo Barral on ORCID`,
        isActive: true,
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com/in/hugo-barral/",
        linkTitle: `Hugo Barral on LinkedIn`,
        isActive: true, // Assuming Claude doesn't have a LinkedIn profile
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    Linkedin: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    RSS: "RSS",
};
