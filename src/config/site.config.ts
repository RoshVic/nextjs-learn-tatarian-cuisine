export const siteConfig = {
    title: "Tatarian Cuisine",
    description: "Tatarian Cuisine Recipes",
    navItems: [
        { href: "/", label: "Recipes" },
        { href: "/ingredients", label: "Ingredients" },
        { href: "/about", label: "About" },
    ],
    pagesContent: {
        "/": {
            content: "Here are recipes...",
        },
        "/ingredients": {
            content: "Traditional ingredients of tatarian cuisine...",
        },
        "/about": {
            content: `
            <p>
                Tatatian cuisine is a bright combination of fulfilling meat dishes...
            </p>
            <br>
                <h2>Main dishes of tatarian cuisine</h2>
            </br>
            <ul>
                <li>
                    <strong>Line</strong> one
                </li>
                <li>
                    <strong>Line</strong> two
                </li>
                <li>
                    <strong>Line</strong> three
                </li>
                <li>
                    <strong>Line</strong> four
                </li>
                <li>
                    <strong>Line</strong> five
                </li>
            </ul>
            `,
        },
    },
};
