import type { Localized } from '../../types/demo.type';
import { toImageHtml } from '../../utils/svg.utils';

/** The sample text of the screens, as the editor receives it. */
export const DOCUMENTS = {
  article: {
    fr: [
      '<h2>Partir avant six heures</h2>',
      '<p>La RN7 quitte Antananarivo par le sud. À l’aube, il reste de la brume sur les rizières et ',
      '<mark>presque personne sur la route</mark>. Comptez environ 170 km jusqu’à Antsirabe.</p>',
      toImageHtml('Rizières en terrasses au lever du jour', 'Les hautes terres au lever du jour'),
      '<h2>S’arrêter à Ambatolampy</h2>',
      '<p>La ville fond l’aluminium pour en faire des marmites. Les ateliers se visitent, et ',
      '<strong>le plus simple est de demander sur place</strong>.</p>',
      '<blockquote><p>On ne traverse pas les hautes terres, on s’y arrête.</p></blockquote>',
      '<h2>Arriver à Antsirabe</h2>',
      '<p>La ville est connue pour ses eaux thermales et ses pousse-pousse. Trois choses à faire en ',
      'arrivant :</p>',
      '<ul><li><p>le tour du centre en pousse-pousse</p></li>',
      '<li><p>le lac Andraikiba en fin de journée</p></li>',
      '<li><p>un pull dans le sac, les nuits sont fraîches</p></li></ul>',
    ].join(''),
    en: [
      '<h2>Leave before six</h2>',
      '<p>The RN7 leaves Antananarivo to the south. At dawn there is still mist on the rice fields ',
      'and <mark>hardly anyone on the road</mark>. Allow about 170 km to Antsirabe.</p>',
      toImageHtml('Terraced rice fields at sunrise', 'The highlands at sunrise'),
      '<h2>Stop in Ambatolampy</h2>',
      '<p>The town casts aluminium into cooking pots. You can visit the workshops, and <strong>the ',
      'easiest way is to ask on the spot</strong>.</p>',
      '<blockquote><p>You don’t cross the highlands, you stop in them.</p></blockquote>',
      '<h2>Arrive in Antsirabe</h2>',
      '<p>The town is known for its hot springs and its rickshaws. Three things to do once there:</p>',
      '<ul><li><p>a rickshaw tour of the centre</p></li>',
      '<li><p>Lake Andraikiba at the end of the day</p></li>',
      '<li><p>a jumper in the bag, nights are cool</p></li></ul>',
    ].join(''),
  },
  comment: {
    fr: [
      '<p>D’accord avec toi sur le titre. Je propose <strong>« Une journée sur la RN7 »</strong>, ',
      'plus court.</p>',
    ].join(''),
    en: [
      '<p>Agreed on the title. I suggest <strong>“A day on the RN7”</strong>, it’s shorter.</p>',
    ].join(''),
  },
  message: {
    fr: [
      '<p>Bonjour Lova,</p>',
      '<p>Votre commande est partie ce matin. Vous pouvez :</p>',
      '<ol><li><p>suivre le colis depuis votre compte</p></li>',
      '<li><p>changer le point de retrait <u>avant ce soir</u></p></li></ol>',
      '<p>Bonne journée,<br>Hanta</p>',
    ].join(''),
    en: [
      '<p>Hello Lova,</p>',
      '<p>Your order left this morning. You can:</p>',
      '<ol><li><p>track the parcel from your account</p></li>',
      '<li><p>change the pick-up point <u>before tonight</u></p></li></ol>',
      '<p>Have a good day,<br>Hanta</p>',
    ].join(''),
  },
  product: {
    fr: [
      '<p>Panier rond en raphia, tressé à la main. <strong>Anses en cuir</strong>, doublure en ',
      'coton.</p>',
      '<ul><li><p>Diamètre 38 cm</p></li>',
      '<li><p>Se nettoie avec un chiffon humide</p></li></ul>',
    ].join(''),
    en: [
      '<p>Round raffia basket, woven by hand. <strong>Leather handles</strong>, cotton lining.</p>',
      '<ul><li><p>38 cm across</p></li>',
      '<li><p>Clean with a damp cloth</p></li></ul>',
    ].join(''),
  },
  basic: {
    fr: [
      '<h2>Notes de réunion</h2>',
      '<p>Trois décisions <strong>prises aujourd’hui</strong>, à relire avant vendredi. Le reste ',
      'attend <em>la prochaine version</em>.</p>',
      '<ul><li><p>garder la barre d’outils en bas</p></li>',
      '<li><p>traduire les libellés</p></li></ul>',
    ].join(''),
    en: [
      '<h2>Meeting notes</h2>',
      '<p>Three decisions <strong>made today</strong>, to review before Friday. The rest waits for ',
      '<em>the next version</em>.</p>',
      '<ul><li><p>keep the toolbar at the bottom</p></li>',
      '<li><p>translate the labels</p></li></ul>',
    ].join(''),
  },
  short: {
    fr: [
      '<p>Ce résumé tient en une phrase, et il arrive bientôt au bout de la place prévue.</p>',
    ].join(''),
    en: [
      '<p>This summary fits in one sentence, and it will soon reach the end of its space.</p>',
    ].join(''),
  },
  styles: {
    fr: [
      '<p><span style="font-family: Georgia, serif; font-size: 32px">Un titre en Georgia</span></p>',
      '<p>Du texte <span style="color: #c2185b">en couleur</span>, <span style="background-color: ',
      '#a5d6a7">sur fond vert</span>, <mark>surligné</mark>, ou <span style="font-size: 20px">un peu ',
      'plus grand</span>.</p>',
      '<p style="text-align: center"><span style="font-family: Courier New, monospace">Et une ligne ',
      'centrée, à la machine.</span></p>',
      '<hr>',
      '<p>Tapez ==deux signes égal== autour d’un mot.</p>',
    ].join(''),
    en: [
      '<p><span style="font-family: Georgia, serif; font-size: 32px">A title in Georgia</span></p>',
      '<p>Text <span style="color: #c2185b">in colour</span>, <span style="background-color: ',
      '#a5d6a7">on green</span>, <mark>highlighted</mark>, or <span style="font-size: 20px">slightly ',
      'larger</span>.</p>',
      '<p style="text-align: center"><span style="font-family: Courier New, monospace">And a centred ',
      'line, typewriter style.</span></p>',
      '<hr>',
      '<p>Type two equal signs around a word.</p>',
    ].join(''),
  },
  tasks: {
    fr: [
      '<h3>Avant la mise en ligne</h3>',
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><p>Relire le titre</p>',
      '</li>',
      '<li data-type="taskItem" data-checked="true"><p>Ajouter un texte alternatif aux images</p>',
      '</li>',
      '<li data-type="taskItem" data-checked="false"><p>Vérifier les liens</p>',
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="false"><p>ceux du sommaire</p>',
      '</li></ul></li>',
      '<li data-type="taskItem" data-checked="false"><p>Prévenir l’équipe</p></li></ul>',
    ].join(''),
    en: [
      '<h3>Before publishing</h3>',
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><p>Proofread the ',
      'title</p></li>',
      '<li data-type="taskItem" data-checked="true"><p>Add alt text to the images</p></li>',
      '<li data-type="taskItem" data-checked="false"><p>Check the links</p>',
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="false"><p>those in the ',
      'contents</p></li></ul></li>',
      '<li data-type="taskItem" data-checked="false"><p>Tell the team</p></li></ul>',
    ].join(''),
  },
  table: {
    fr: [
      '<p>Les étapes du trajet :</p>',
      '<table><tbody><tr><th><p>Étape</p></th><th><p>Distance</p></th><th><p>Pause</p></th></tr>',
      '<tr><td><p>Antananarivo</p></td><td><p>0 km</p></td><td><p>Café</p></td></tr>',
      '<tr><td><p>Ambatolampy</p></td><td><p>68 km</p></td><td><p>Ateliers</p></td></tr>',
      '<tr><td><p>Antsirabe</p></td><td><p>170 km</p></td><td><p>Arrivée</p></td></tr>',
      '</tbody></table>',
    ].join(''),
    en: [
      '<p>The steps of the trip:</p>',
      '<table><tbody><tr><th><p>Step</p></th><th><p>Distance</p></th><th><p>Break</p></th></tr>',
      '<tr><td><p>Antananarivo</p></td><td><p>0 km</p></td><td><p>Coffee</p></td></tr>',
      '<tr><td><p>Ambatolampy</p></td><td><p>68 km</p></td><td><p>Workshops</p></td></tr>',
      '<tr><td><p>Antsirabe</p></td><td><p>170 km</p></td><td><p>Arrival</p></td></tr>',
      '</tbody></table>',
    ].join(''),
  },
  image: {
    fr: [
      '<p>Une image garde son texte alternatif et sa légende :</p>',
      toImageHtml('Rizières en terrasses', 'Les hautes terres au lever du jour'),
      '<p></p>',
    ].join(''),
    en: [
      '<p>An image keeps its alt text and its caption:</p>',
      toImageHtml('Terraced rice fields', 'The highlands at sunrise'),
      '<p></p>',
    ].join(''),
  },
  code: {
    fr: [
      '<p>Le composant se place comme un champ, avec <code>value</code> et <code>onChange</code> ',
      ':</p>',
      '<pre><code class="language-javascript">const [value, setValue] = useState(\'\');\n\nreturn (\n',
      '  &lt;TextEditor value={value} onChange={setValue} /&gt;\n);</code></pre>',
      '<p></p>',
    ].join(''),
    en: [
      '<p>The component works like a field, with <code>value</code> and <code>onChange</code>:</p>',
      '<pre><code class="language-javascript">const [value, setValue] = useState(\'\');\n\nreturn (\n',
      '  &lt;TextEditor value={value} onChange={setValue} /&gt;\n);</code></pre>',
      '<p></p>',
    ].join(''),
  },
  mention: {
    fr: [
      '<p>Qui peut relire cette page ? </p>',
    ].join(''),
    en: [
      '<p>Who can review this page? </p>',
    ].join(''),
  },
  video: {
    fr: [
      '<p>La vidéo de présentation :</p>',
      '<div data-youtube-video><iframe src="https://www.youtube.com/watch?v=Hi1jrH64TKs" width="560" ',
      'height="315"></iframe></div>',
      '<p></p>',
    ].join(''),
    en: [
      '<p>The introduction video:</p>',
      '<div data-youtube-video><iframe src="https://www.youtube.com/watch?v=Hi1jrH64TKs" width="560" ',
      'height="315"></iframe></div>',
      '<p></p>',
    ].join(''),
  },
  async: {
    fr: '<p>Ce texte arrive <strong>une seconde après l’éditeur</strong>, comme depuis une API.</p>',
    en: '<p>This text arrives <strong>one second after the editor</strong>, as from an API.</p>',
  },
  parser: {
    fr: [
      '<h2>Afficher le contenu sans installer l’éditeur</h2>',
      '<p>Le paquet <a href="https://www.npmjs.com/package/tiptap-parser">tiptap-parser</a> suffit ',
      'pour <strong>lire</strong> ce que l’éditeur a écrit :</p>',
      '<pre><code>import TiptapParser from \'tiptap-parser\';\n\n',
      'const App = () =&gt; (\n  &lt;TiptapParser content="&lt;p&gt;Hello&lt;/p&gt;" /&gt;\n);',
      '</code></pre>',
    ].join(''),
    en: [
      '<h2>Display the content without installing the editor</h2>',
      '<p>The package <a href="https://www.npmjs.com/package/tiptap-parser">tiptap-parser</a> is ',
      'enough to <strong>read</strong> what the editor wrote:</p>',
      '<pre><code>import TiptapParser from \'tiptap-parser\';\n\n',
      'const App = () =&gt; (\n  &lt;TiptapParser content="&lt;p&gt;Hello&lt;/p&gt;" /&gt;\n);',
      '</code></pre>',
    ].join(''),
  },
} satisfies Record<string, Localized>;
