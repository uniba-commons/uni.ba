import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "UNIBA",
  description: "A Bazaar of Creation",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'バザールとは', link: '/bazaar/' },
      { text: 'bazaar:1', link: '/protocol/bazaar-1.html', target: '_self' },
      { text: 'Auth Docs', link: 'https://auth.uni.ba/docs' }
    ],

    sidebar: {
      '/bazaar/': [
        { text: 'バザールとは', link: '/bazaar/' },
        { text: '考えていること', link: '/bazaar/kangae' },
        { text: 'バザールに乗せる', link: '/bazaar/noseru' },
        { text: 'バザールの道具', link: '/bazaar/tools' },
        {
          text: '地所の道具',
          items: [
            { text: 'district', link: '/bazaar/district' },
            { text: 'machiya', link: '/bazaar/machiya' },
            { text: 'gonbe', link: '/bazaar/gonbe' },
            { text: 'renju', link: '/bazaar/renju' },
            { text: 'floor', link: '/bazaar/floor' },
            { text: 'endai', link: '/bazaar/endai' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/gy2EZaWe2E' },
      { icon: 'github', link: 'https://github.com/uniba-commons' }
    ]
  }
})
