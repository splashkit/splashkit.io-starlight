// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
// Auto sidebar completion
import starlightAutoSidebar from 'starlight-auto-sidebar';
// katex support
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKaTeX from 'rehype-katex';
// Custom heading ids
import remarkHeadingId from 'remark-heading-id';
// Link validation support
import starlightLinksValidator from 'starlight-links-validator';
import embed from 'astro-embed/integration';

// https://astro.build/config
export default defineConfig({
  site: 'https://splashkit.programmers.guide/',
  markdown: {
    shikiConfig: {
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      theme: "kanagawa-wave",
      langs: [],
      wrap: true,
    },
    processor: unified({
      remarkPlugins: [remarkMath, [remarkHeadingId, { defaults: true }]],
      rehypePlugins: [rehypeKaTeX],
    }),
  },
  integrations: [
    embed(),
    starlight({
      title: "SplashKit",
      description: 'SplashKit is a cross-platform game engine for C, C++ and Objective-C. It provides a simple API for 2D game development.',
      customCss: [
        "/src/styles/custom.css",
        "/src/styles/background.css",
        "/src/styles/cards.css",
      ],
      plugins: [
        starlightAutoSidebar(), 
        starlightLinksValidator({
          errorOnRelativeLinks: true,
        }),
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/splashkit' },
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@splashkit7674' },
      ],
      favicon: "/images/favicon.svg",
      logo: {
        src: "./src/assets/favicon.svg",
      },
      sidebar: [
        {
          label: "Installation",
          items: [
            { autogenerate: {directory: "installation"}},
          ],
        },
        {
          label: "Troubleshooting",
          collapsed: true,
          items: [
            { autogenerate: { directory: "troubleshoot"} }
          ],
        },
        {
          label: "API Documentation",
          items: [
            { autogenerate: { directory: "api" } }
          ]
        },
        {
          label: "Tutorials and Guides",
          items: [
            { label: "Overview", link: "guides/" },
            { 
              label: "Getting Started",
              collapsed: true,
              items: [
                { label: "Drawing with Procedures", link: "guides/graphics/drawing-using-procedures" },
                { label: "Understanding Double Buffering", link: "guides/graphics/double-buffering" },
                { label: "Graphical User Inputs", link: "guides/input/user-inputs-in-graphical-applications" },
                { label: "Loading Resources with Bundles", link: "guides/resources/loading-resources-with-bundles" },
                { label: "Getting Started With Audio", link: "guides/audio/getting-started-with-audio" },
                { label: "Using Animations", link: "guides/animations/using-animations" },
                { label: "SplashKit Camera", link: "guides/camera/using-splashkit-camera" },
                { label: "Useful Utilities", link: "guides/utilities/useful-utilities" },
                { label: "Using JSON in SplashKit", link: "guides/json/getting-started-with-json" },
                { label: "SplashKit Colors", link: "guides/color/splashkit-colors" },
              ],
            },
            { 
              label: "Raspberry GPIO", 
              collapsed: true,
              items: [{autogenerate: { directory: "guides/raspberry-gpio" } }] 
            },
            {
              label: "Physics",
              collapsed: true,
              items: [{ autogenerate: { directory: "guides/physics" } }] 
            },
            { 
              label: "Interface",
              collapsed: true,
              items: [{ autogenerate: { directory: "guides/interface" } }]
            },
            { 
              label: "Networking",
              collapsed: true,
              items: [{ autogenerate: { directory: "guides/networking" } }]
            },
            {
              label: "Beyond SplashKit",
              collapsed: true,
              items: [
                { label: "Overview", link: "guides/beyond-splashkit/" },
                { label: "Using SDL2", items: [{autogenerate: { directory: "guides/beyond-splashkit/sdl2" } }]},
                { label: "Cryptography", items: [{autogenerate: { directory: "guides/beyond-splashkit/cryptography" } }]},
                { label: "Utilities", items: [{autogenerate: { directory: "guides/beyond-splashkit/utilities" } }]},
              ],
            },
          ],
        },
      ],

    }),
  ],

  server: {
    host: true,
    port: 4321
  },
});
