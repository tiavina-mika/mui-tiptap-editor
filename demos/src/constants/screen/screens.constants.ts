import { uploadFile } from '../../services/upload.service';
import { CUSTOM_ICONS } from '../editor/icons.constants';
import { ALL_TOOLS, SHORT_TOOLS, WRITE_TOOLS } from '../editor/toolbar.constants';
import { DOCUMENTS } from './documents.constants';

import type { Section } from '../../types/demo.type';

export const SECTIONS: Section[] = [
  {
    title: { fr: 'En situation', en: 'In an application' },
    screens: [
      {
        id: 'article',
        title: { fr: 'Rédiger un article', en: 'Write an article' },
        tip: {
          fr: 'ajoutez un titre, le sommaire suit.',
          en: 'add a heading, the contents follow.',
        },
        sample: DOCUMENTS.article,
        scene: 'article',
        settings: {
          toolbar: WRITE_TOOLS,
          toolbarPosition: 'top',
          disableTabs: true,
          withCharacterCount: true,
          disableTableOfContents: false,
        },
      },
      {
        id: 'comment',
        title: { fr: 'Répondre en commentaire', en: 'Reply in a comment' },
        tip: {
          fr: 'tapez @ pour citer quelqu’un, puis publiez.',
          en: 'type @ to mention someone, then post.',
        },
        sample: DOCUMENTS.comment,
        scene: 'comment',
        settings: {
          toolbar: ['bold', 'italic', 'link', 'bulletList', 'mention'],
          disableTabs: true,
          placeholder: { fr: 'Votre réponse…', en: 'Your reply…' },
        },
      },
      {
        id: 'message',
        title: { fr: 'Écrire à un client', en: 'Write to a customer' },
        tip: { fr: 'passez sur Aperçu avant d’envoyer.', en: 'open Preview before sending.' },
        sample: DOCUMENTS.message,
        scene: 'message',
        settings: {
          toolbar: [
            'bold', 'italic', 'underline', 'bulletList', 'orderedList', 'link', 'image',
            'history',
          ],
        },
      },
      {
        id: 'product',
        title: { fr: 'Décrire un produit', en: 'Describe a product' },
        tip: {
          fr: 'videz la description, puis enregistrez.',
          en: 'clear the description, then save.',
        },
        sample: DOCUMENTS.product,
        scene: 'product',
        settings: {
          toolbar: SHORT_TOOLS,
          disableTabs: true,
          label: { fr: 'Description', en: 'Description' },
          helperText: { fr: 'Affichée sous le prix.', en: 'Shown below the price.' },
          withCharacterCount: true,
          characterLimit: 300,
        },
      },
    ],
  },
  {
    title: { fr: 'Le champ', en: 'The field' },
    screens: [
      {
        id: 'default',
        title: { fr: 'Par défaut', en: 'Default' },
        tip: {
          fr: 'sélectionnez un mot pour ouvrir le menu contextuel.',
          en: 'select a word to open the bubble menu.',
        },
        sample: DOCUMENTS.basic,
        settings: {},
      },
      {
        id: 'empty',
        title: { fr: 'Vide', en: 'Empty' },
        tip: { fr: 'écrivez une première ligne.', en: 'write a first line.' },
        settings: {
          label: { fr: 'Votre message', en: 'Your message' },
          placeholder: { fr: 'Commencez à écrire…', en: 'Start writing…' },
          helperText: { fr: 'Visible par toute l’équipe.', en: 'Visible to the whole team.' },
        },
      },
      {
        id: 'error',
        title: { fr: 'En erreur', en: 'With an error' },
        tip: {
          fr: 'changez le message d’erreur dans les réglages.',
          en: 'change the error message in the settings.',
        },
        settings: {
          label: { fr: 'Votre message', en: 'Your message' },
          placeholder: { fr: 'Commencez à écrire…', en: 'Start writing…' },
          error: {
            fr: 'Écrivez un message avant d’envoyer.',
            en: 'Write a message before sending.',
          },
          toolbar: SHORT_TOOLS,
        },
      },
      {
        id: 'counter',
        title: { fr: 'Compteur', en: 'Character count' },
        tip: { fr: 'écrivez, le compte suit.', en: 'type, the count follows.' },
        sample: DOCUMENTS.basic,
        settings: {
          withCharacterCount: true,
          characterLimit: 500,
        },
      },
      {
        id: 'limit',
        title: { fr: 'Limite atteinte', en: 'Limit reached' },
        tip: { fr: 'essayez d’ajouter une lettre.', en: 'try adding a letter.' },
        sample: DOCUMENTS.short,
        settings: {
          withCharacterCount: true,
          characterLimit: 80,
          toolbar: SHORT_TOOLS,
        },
      },
      {
        id: 'readonly',
        title: { fr: 'Lecture seule', en: 'Read only' },
        tip: {
          fr: 'le même contenu, sans barre ni bordure.',
          en: 'the same content, with no toolbar or border.',
        },
        sample: DOCUMENTS.article,
        component: 'TextEditorReadOnly',
        settings: {},
      },
    ],
  },
  {
    title: { fr: 'La barre d’outils', en: 'The toolbar' },
    screens: [
      {
        id: 'full',
        title: { fr: 'Complète', en: 'Full' },
        tip: {
          fr: 'retirez des boutons dans les réglages.',
          en: 'remove buttons in the settings.',
        },
        sample: DOCUMENTS.basic,
        settings: {
          toolbar: ALL_TOOLS,
        },
      },
      {
        id: 'minimal',
        title: { fr: 'Essentielle', en: 'Essential' },
        tip: { fr: 'cinq boutons suffisent souvent.', en: 'five buttons are often enough.' },
        sample: DOCUMENTS.basic,
        settings: {
          toolbar: SHORT_TOOLS,
        },
      },
      {
        id: 'top',
        title: { fr: 'En haut', en: 'At the top' },
        tip: {
          fr: 'comparez avec la position du bas.',
          en: 'compare with the bottom position.',
        },
        sample: DOCUMENTS.basic,
        settings: {
          toolbarPosition: 'top',
        },
      },
      {
        id: 'bubble',
        title: { fr: 'Menu contextuel', en: 'Bubble menu' },
        tip: { fr: 'sélectionnez du texte.', en: 'select some text.' },
        sample: DOCUMENTS.basic,
        shouldSelectText: true,
        settings: {
          bubbleMenuToolbar: SHORT_TOOLS,
          toolbar: ['history'],
          disableTabs: true,
        },
      },
      {
        id: 'floating',
        title: { fr: 'Menu flottant', en: 'Floating menu' },
        tip: {
          fr: 'cliquez à la fin, puis Entrée : il s’ouvre sur la ligne vide.',
          en: 'click at the end, then Enter: it opens on the empty line.',
        },
        sample: DOCUMENTS.basic,
        settings: {
          withFloatingMenu: true,
          floatingMenuToolbar: ['heading', 'bulletList', 'bold'],
          toolbar: ['history'],
          disableTabs: true,
        },
      },
      {
        id: 'icons',
        title: { fr: 'Icônes remplacées', en: 'Custom icons' },
        tip: {
          fr: 'chaque icône accepte votre image.',
          en: 'each icon takes your own picture.',
        },
        sample: DOCUMENTS.basic,
        settings: {
          icons: CUSTOM_ICONS,
          toolbar: ['bold', 'italic', 'underline', 'bulletList', 'link', 'history'],
        },
      },
    ],
  },
  {
    title: { fr: 'Les contenus', en: 'The content' },
    screens: [
      {
        id: 'styles',
        title: { fr: 'Styles de texte', en: 'Text styles' },
        tip: {
          fr: 'sélectionnez un mot, changez sa police.',
          en: 'select a word, change its font.',
        },
        sample: DOCUMENTS.styles,
        settings: {
          toolbar: [
            'fontFamily', 'fontSize', 'lineHeight', 'bold', 'italic', 'color',
            'backgroundColor', 'highlight', 'align', 'horizontalRule', 'history',
          ],
        },
      },
      {
        id: 'tasks',
        title: { fr: 'Liste de tâches', en: 'Task list' },
        tip: {
          fr: 'tapez [ ] puis espace sur une nouvelle ligne.',
          en: 'type [ ] then a space on a new line.',
        },
        sample: DOCUMENTS.tasks,
        settings: {
          toolbar: ['heading', 'bold', 'highlight', 'bulletList', 'taskList', 'history'],
        },
      },
      {
        id: 'table',
        title: { fr: 'Tableau', en: 'Table' },
        tip: {
          fr: 'cliquez dans une cellule, puis sur le bouton Tableau.',
          en: 'click in a cell, then on the Table button.',
        },
        sample: DOCUMENTS.table,
        settings: {
          toolbar: ['bold', 'italic', 'align', 'table', 'history'],
        },
      },
      {
        id: 'image',
        title: { fr: 'Image', en: 'Image' },
        tip: { fr: 'déposez une image dans le texte.', en: 'drop a picture into the text.' },
        sample: DOCUMENTS.image,
        settings: {
          toolbar: ['bold', 'italic', 'image', 'history'],
          uploadFileOptions: { maxSize: 5, maxFilesNumber: 2 },
        },
      },
      {
        id: 'code',
        title: { fr: 'Code', en: 'Code' },
        tip: { fr: 'copiez le bloc avec son bouton.', en: 'copy the block with its button.' },
        sample: DOCUMENTS.code,
        settings: {
          toolbar: ['bold', 'italic', 'code', 'codeBlock', 'history'],
        },
      },
      {
        id: 'mention',
        title: { fr: 'Mentions', en: 'Mentions' },
        tip: {
          fr: 'tapez @h à la fin de la phrase.',
          en: 'type @h at the end of the sentence.',
        },
        sample: DOCUMENTS.mention,
        settings: {
          toolbar: ['bold', 'italic', 'mention', 'history'],
          userPathname: '/profile',
        },
      },
      {
        id: 'video',
        title: { fr: 'Vidéo YouTube', en: 'YouTube video' },
        tip: { fr: 'ajoutez un lien, puis lancez la lecture.', en: 'add a link, then play it.' },
        sample: DOCUMENTS.video,
        settings: {
          toolbar: ['bold', 'italic', 'youtube', 'history'],
        },
      },
    ],
  },
  {
    title: { fr: 'Le sommaire', en: 'Table of contents' },
    screens: [
      {
        id: 'toc-right',
        title: { fr: 'À droite', en: 'On the right' },
        tip: { fr: 'cliquez sur une ligne du sommaire.', en: 'click a line of the contents.' },
        sample: DOCUMENTS.article,
        settings: {
          disableTableOfContents: false,
          toolbar: WRITE_TOOLS,
        },
      },
      {
        id: 'toc-left',
        title: { fr: 'À gauche', en: 'On the left' },
        tip: { fr: 'cliquez sur une ligne du sommaire.', en: 'click a line of the contents.' },
        sample: DOCUMENTS.article,
        settings: {
          disableTableOfContents: false,
          tableOfContentPosition: 'left',
          toolbar: WRITE_TOOLS,
        },
      },
      {
        id: 'toc-top',
        title: { fr: 'Au-dessus', en: 'Above' },
        tip: { fr: 'pratique sur un écran étroit.', en: 'handy on a narrow screen.' },
        sample: DOCUMENTS.article,
        settings: {
          disableTableOfContents: false,
          tableOfContentPosition: 'top',
          toolbar: WRITE_TOOLS,
        },
      },
    ],
  },
  {
    title: { fr: 'Dans votre code', en: 'In your code' },
    screens: [
      {
        id: 'hook-form',
        title: { fr: 'React Hook Form', en: 'React Hook Form' },
        tip: {
          fr: 'envoyez le formulaire vide, puis avec un texte.',
          en: 'submit the form empty, then with some text.',
        },
        scene: 'form',
        settings: {
          toolbar: SHORT_TOOLS,
          disableTabs: true,
          label: { fr: 'Contenu', en: 'Content' },
          placeholder: { fr: 'Commencez à écrire…', en: 'Start writing…' },
        },
      },
      {
        id: 'async-value',
        title: { fr: 'Valeur asynchrone', en: 'Async initial value' },
        tip: {
          fr: 'cliquez sur Recommencer pour revoir le chargement.',
          en: 'click Start over to see it load again.',
        },
        sample: DOCUMENTS.async,
        scene: 'async',
        settings: {},
      },
      {
        id: 'upload',
        title: { fr: 'Envoi d’image à une API', en: 'Image upload to an API' },
        tip: {
          fr: 'ajoutez une image, 900 × 500 px au plus : elle part vers une API de test publique.',
          en: 'add a picture, 900 × 500 px at most: it goes to a public test API.',
        },
        sample: DOCUMENTS.image,
        settings: {
          toolbar: ['bold', 'italic', 'image', 'history'],
          uploadFileOptions: {
            uploadFile,
            maxSize: 5,
            maxFilesNumber: 2,
            allowedMimeTypes: ['image/jpeg', 'image/png', 'image/jpg'],
            imageMaxWidth: 900,
            imageMaxHeight: 500,
          },
        },
      },
      {
        id: 'parser',
        title: { fr: 'Lire sans l’éditeur', en: 'Read without the editor' },
        tip: {
          fr: 'le contenu s’affiche avec tiptap-parser seul.',
          en: 'the content is displayed by tiptap-parser alone.',
        },
        sample: DOCUMENTS.parser,
        component: 'TiptapParser',
        settings: {},
      },
    ],
  },
];

export const SCREENS = SECTIONS.flatMap((section) => section.screens);

export const FIRST_SCREEN = SCREENS[0];

/** what "Fill in" writes on a screen that has no sample */
export const FALLBACK_SAMPLE = DOCUMENTS.basic;
