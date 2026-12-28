import { classicTheme } from '@vuepress/theme-classic'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import markdownItRegex from 'markdown-it-regex'
import markdownItBracketedSpans from 'markdown-it-bracketed-spans'
import markdownItAttrs from 'markdown-it-attrs'

export default defineUserConfig({
  lang: 'en-US',
  title: 'Kokanu',
  description: 'The minimal IAL.',
  theme: classicTheme({
    logo: '/images/logo.svg',
    externalLinkIcon: false,

    navbar: [
      '/',
      '/guide/',
      { text: 'Reference', link: '/reference/' },
      { text: 'Texts', link: '/texts/' },
      {
        text: 'Dictionary',
        link: 'https://dictionary.kokanu.com/'
      },
      {
        text: 'Discord',
        link: 'https://discord.gg/fMAfGRkGvQ'
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          collapsible: true,
          children: [
            'README.md',
            'pronunciation.md',
            'basic-sentences.md',
            'complex-sentences.md',
            'derivations.md',
            'tense_aspect_mood.md',
            'questions-clauses.md',
            'grammar-particles.md',
            'numbers-maths.md',
            'advanced-vocabulary.md'
            // add more chapters later
          ],
        },
      ],

      '/reference/': [
        {
          text: 'Reference',
          children: [
            'README.md',
            'basic-grammar.md',
            'pronunciation.md',
            'clarifying-descriptions.md',
            'word-derivations.md',
            'using-the-parts-of-speech.md',
            'tense-aspect-mood.md',
            'numbers-mathematics.md',
          ]
        },
        '/reference/special-words/'
      ],
      '/reference/special-words/': [
        '/reference/',
        {
          text: 'Special Words',
          children: [
            'README.md',
            'hon.md',
            'hu.md',
            'ka.md',
            'ki.md',
            'la.md',
            'lun.md',
            'peko.md',
            'se.md',
            'so.md',
            'sun.md',
            'wi.md',
            'mu.md',
            'pan.md'
          ]
        }
      ],
      '/texts/': [
        {
          text: 'Example Texts',
          children: [
            'README.md',
            'lanki-je-lipu-namu.md',
            'o-teneme-mulu.md',
            'o-nase.md',
            'titi-tu-le-wi-mulu-ju.md',
            // add more texts later
          ]
        },
        '/texts/poetry-anthology/'
      ],
      '/texts/poetry-anthology/': [
        '/texts/',
        {
          text: "Poetry Anthology",
          children: [
            'mu-sapi-tasuwi-je-te-konkulen-takaha.md',
            'lipu.md',
            'osimantija.md',
            'lonton.md',
            'mu-cuma-kike.md',
            'kamikase.md'
          ]
        }
      ]
    },

    repo: 'Kokanu/vuepress-docs',
    docsDir: 'docs',
    editLinkPattern: ':repo/edit/:branch/:path',
  }),

  bundler: viteBundler(),

  // Convert every word preceded by $ into a gloss
  extendsMarkdown: (md) => {
    md.use(markdownItRegex, {
      name: 'dictionary',
      regex: /\$(\w+)/,
      replace: (match) => {
        return `<a href="https://dictionary.kokanu.com/${match}?lang=en" style="text-decoration:none">${match}</a>`
      }
    })

    md.use(markdownItBracketedSpans)
    md.use(markdownItAttrs)
  }
})
