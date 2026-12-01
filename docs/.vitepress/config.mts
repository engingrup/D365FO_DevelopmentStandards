import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/D365FO_DevelopmentStandards/',
  title: "D365FO Standartları",
  description: "Best Practices and Coding Standards for Dynamics 365 Finance and Operations",
  themeConfig: {
    nav: [
      { text: 'Mimari', link: '/' }
    ],

    sidebar: [
      {
        text: 'Standards',
        items: [
          { text: 'General', link: '/' },
          { text: 'Data Model', link: '/data-model' },
          { text: 'Coding Standards', link: '/code' },
          { text: 'User Interface', link: '/user-interface' },
          { text: 'DevOps', link: '/devops' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://engingrup.github.io/D365FO_DevelopmentStandards/' }
    ],
    
    search: {
      provider: 'local'
    }
  }
})
