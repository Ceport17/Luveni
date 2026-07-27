import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Cat } from '../types';

export type Language = 'de' | 'pt';

export const translations = {
  de: {
    // Header
    nav: {
      home: 'Startseite',
      about: 'Über Luveni',
      cats: 'Vermittlung',
      donation: 'Spenden',
      instagram: 'Instagram',
      aboutMe: 'Über mich',
      info: 'Vermittlungs-Infos',
      contact: 'Kontakt',
      cta: 'Katzen Vermittlung',
    },
    translateBtn: 'Traduzir para português',
    translateFlag: '🇵🇹',
    
    // Hero Slider
    hero: {
      slide1: 'Ein kleines lokales Katzenprojekt in der Region Guimarães.',
      slide2: 'Zurück in Portugal. Für die Katzen, die ich nicht vergessen konnte.',
      slide3: 'Kleine Schützlinge werden hier vermittelt.',
      cta: 'Diese Schützlinge suchen ein liebevolles zuhause.',
    },

    // Project Intro
    intro: {
      tagline: '',
      title: 'ÜBER LUVENI',
      subtitle: 'Alles begann mit einer kleinen Katze.',
      paragraphs: [
        'Vor einem Jahr habe ich mehrere Monate in Portugal verbracht, weil ich dort eine Workation gemacht habe. In einem kleinen Dorf in der Region Guimarães ist mir eine etwa vier Wochen alte Katze begegnet. Sie war krank, viel zu klein und ich wusste, dass ich sie nicht einfach zurücklassen konnte.',
        'Ich habe sie aufgepäppelt, tierärztlich versorgen lassen und später mit nach Deutschland genommen. Heute heißt sie Veni. Sie ist der Grund, warum es Luveni überhaupt gibt.',
        'Zurück in Deutschland konnte ich die anderen Katzen aus diesem Dorf einfach nicht vergessen. Deshalb bin ich wieder nach Portugal gekommen. Diesmal nicht für einen Urlaub oder eine Workation, sondern für mehrere Monate – mit dem Wunsch herauszufinden, wie ich den Katzen dort langfristig helfen kann.',
        'Gemeinsam mit dem Tierheim vor Ort möchte ich möglichst viele Katzen kastrieren lassen, damit immer weniger Kitten auf der Straße geboren werden. Die erwachsenen Katzen sollen in ihrer gewohnten Umgebung bleiben und dort regelmäßig versorgt werden. Für die jungen Kitten wünsche ich mir dagegen ein liebevolles Zuhause, in dem sie sicher aufwachsen können.',
        'Luveni ist ein kleines privates Projekt von mir. Wenn ich auch nur ein paar Katzen helfen konnte, hat es sich für mich schon gelohnt. Vieles entwickelt sich unterwegs und genau das macht es irgendwie auch aus.',
        'Diesen Weg teile ich auch auf Instagram, weil ich hoffe, dass ich damit auch andere Menschen motivieren kann. Denn manchmal können schon ganz kleine Projekte viel bewirken.'
      ],
      calloutTitle: 'Was ich hier vor Ort aufbauen möchte',
      pillar1Title: 'Kastrationen',
      pillar1Desc: 'Gemeinsam mit dem Tierheim vor Ort möchte ich dazu beitragen, dass sich die Zahl der Straßenkatzen langfristig verringert.',
      pillar2Title: 'Versorgung',
      pillar2Desc: 'Die erwachsenen Katzen sollen dort bleiben, wo sie ihr Revier kennen. Mein Ziel ist, sie regelmäßig zu versorgen und medizinische Hilfe zu organisieren, wenn sie gebraucht wird.',
      pillar3Title: 'Vermittlung',
      pillar3Desc: 'Für die Kitten wünsche ich mir Familien, die ihnen einen sicheren und liebevollen Start ins Leben schenken. Deshalb suche ich Menschen, die eine Katze adoptieren möchten. Und wenn du schon in der Nähe von Guimarães wohnst, umso besser: Dann komm gerne vorbei und lerne die Katzen kennen!',
      cta: 'KATZEN KENNENLERNEN',
    },

    // Cat Adoption Grid
    catsGrid: {
      tagline: 'SCHÜTZLINGE IN PORTUGAL',
      title: 'VERMITTLUNG',
      more: 'MEHR »',
      bottomCta: 'Du möchtest etwas Geld für dieses Projekt spenden?',
      photoPlaceholder: 'Hier ist bald ein Bild von einer Katze zu sehen, die du adoptieren kannst.',
      siamNoticeTitle: 'Was ich dir noch zu den Siam-Katzen sagen möchte...',
      siamNoticeDesc: 'Bitte wundere dich nicht, dass du hier einige Siam-Mix Katzen findest – diese Rasse ist in dem Dorf sehr weit verbreitet. Wichtig zu wissen ist: Sie sind zwar extrem süß und wunderschön, haben aber auch einen besonders anhänglichen, menschenbezogenen und aufmerksamkeitsbedürftigen Charakter. Bitte informiere dich vorab gut über diese Rasse! 🤎',
    },

    // GoFundMe Donation Section
    donation: {
      tagline: '',
      title: 'Ein paar Katzen haben Menschen, die sie lieben. Aber die Kastrationen stehen noch aus...',
      intro: 'Das Tierheim vor Ort kastriert und versorgt zwar die Straßenkatzen ohne Besitzer, aber es gibt in dem Dorf einige liebevolle Menschen, die Straßenkatzen bei sich aufgenommen haben und sich nun die Kastration finanziell nicht leisten können.',
      detailsText1: 'Die Menschen dort verdienen im Durchschnitt etwa 900 – 1.000 Euro im Monat. Eine Kastration für einen Kater (männlich) kostet 100 – 150 Euro, eine Kastration für eine Katze (weiblich) ca. 300 Euro. Das ist für viele Dorfbewohner eine enorme finanzielle Belastung.',
      detailsText2: 'Daher sammle ich Geld über meine GoFundMe-Kampagne, um die Kastrationen der Katzen zu finanzieren, die bereits ein Zuhause haben, aber Freigänger sind. So wird weiterer Nachwuchs auf den Straßen verhindert.',
      gratitude: 'Ich freue mich über jede einzelne Spende! 🤎',
      btnText: 'JETZT AUF GOFUNDME SPENDEN »',
      btnSubtext: 'Sichere Weiterleitung zur GoFundMe-Spendenkampagne',
    },

    // Adoption Info Section
    adoptionInfo: {
      calloutTitle: 'Mein Herzenswunsch',
      calloutDesc: 'Katzen gelten oft als unkomplizierte Haustiere. Dabei brauchen sie viel mehr als zweimal Futter am Tag und ein paar Minuten spielen. Sie brauchen Beschäftigung, Nähe und Menschen, die wirklich Zeit für sie haben. Und für mich gehört auch dazu, dass Wohnungskatzen nicht alleine leben, sondern einen Artgenossen an ihrer Seite haben.\n\nIch vermittle die Katzen an Menschen, die sie als das sehen, was sie in meinen Augen sind: Familienmitglieder 🤎',
      calloutBtn: 'JETZT KONTAKT AUFNEHMEN',
      mainTitle: 'DU HAST DICH DIREKT VERLIEBT?',
      subtext: 'So würde eine Adoption ablaufen...',
      steps: [
        {
          title: 'Wir lernen uns kennen',
          desc: 'Bevor eine Katze umzieht, lernen wir uns ganz in Ruhe kennen – per Telefon, Online-Gespräch oder persönlich vor Ort. Ich möchte einfach ein Gefühl dafür bekommen, wie du lebst, was du dir wünschst und ob du weißt, was die Adoption einer Katze wirklich bedeutet. Genauso wichtig ist mir, dass du alle Fragen stellen kannst, die dir auf dem Herzen liegen.\n\nUnd wenn du schon in der Nähe von Guimarães wohnst, umso besser: Dann komm sehr gerne vorbei und lerne die Katzen direkt kennen!'
        },
        {
          title: 'Passt es für uns alle?',
          desc: 'Wenn wir beide das Gefühl haben, dass es passt, geht\'s weiter. Mir ist einfach wichtig, dass diese Katzen in ein liebevolles Zuhause kommen, in dem sie sicher sind und viel Aufmerksamkeit erhalten.'
        },
        {
          title: 'Übergabe in Portugal oder Reise nach Deutschland',
          desc: 'Wenn du in Portugal lebst, vereinbaren wir die persönliche Übergabe direkt vor Ort. Wenn die Katze nach Deutschland reist, schauen wir gemeinsam, wie wir den Transport am besten organisieren.'
        },
        {
          title: 'Ein Schutzvertrag und viel Liebe von dir',
          desc: 'Vor dem Einzug kümmere ich mich natürlich um alles, was dazugehört – Impfungen, den Chip, EU-Heimtierausweis und den Schutzvertrag.\n\nUnd wenn deine Katze dann bei dir angekommen ist, hat es wieder eine Katze von der Straße in ein liebevolles Zuhause geschafft. 💛'
        }
      ]
    },

    // Instagram Section
    instagram: {
      title: 'Positive Vibes aus Portugal',
      subtitle: 'Auf Instagram bekommst du noch mehr Einblicke in meine Arbeit vor Ort und in meinen Alltag mit Veni und Lux 😻, die mich für die fünf Monate nach Portugal begleitet haben. Dort nehme ich dich mit und zeige, wie aus einer Idee nach und nach (hoffentlich) etwas Gutes entsteht.',
      moreBtn: 'Weitere Beiträge anzeigen',
      followBtn: 'auf Instagram folgen (@lu.veni)',
      openPost: 'Beitrag öffnen',
      close: 'Schließen',
      bioTitle: 'LUVENI 😸 🤎',
      bioPoint1: 'privat organisiertes Katzenprojekt',
      bioPoint2: 'in einem Dorf Nähe Guimarães 🇵🇹',
      bioPoint3: 'positive Vibes only 💛',
      startingNoticeTitle: 'Ich starte gerade frisch mit meinem Instagram-Kanal!',
      startingNoticeText: 'Dieser Bereich wird sich ganz bald mit meinen Instagram-Beiträgen füllen. Folge mir gerne auf Instagram, damit du von Anfang an dabei bist.',
      postsCount: '0 Beiträge',
      followersCount: '4 Follower',
      followingCount: '0 Gefolgt',
    },

    // About Me & Main Work Section
    aboutMe: {
      bannerText: 'Du möchtest mehr über mich persönlich erfahren?',
      bannerBtn: 'Mehr erfahren',
      title: 'ÜBER MICH',
      subtitle: 'Eigentlich bin ich AI Managerin.',
      p1: 'Ich bin 30, lebe in Hamburg und habe zuerst Politikwissenschaft und später Medieninformatik studiert. Zwei ziemlich unterschiedliche Studiengänge, die heute aber irgendwie perfekt zusammenpassen. Denn mich interessiert vor allem, wie Menschen, Kommunikation und Technologie zusammenspielen.',
      p2: 'Heute arbeite ich als KI-Managerin im Marketing bei einem großen Bildungsanbieter. Mein Job ist eine Mischung aus Automatisierung, KI-Agentensystemen, Webdesign und der Frage, wie KI im Alltag wirklich nützlich werden kann. Und ich liebe alles daran.',
      p3: 'Mein Arbeitgeber ermöglicht mir, bis zu sechs Monate im Jahr aus dem EU-Ausland zu arbeiten. Nur deshalb kann ich mehrere Monate in Portugal verbringen, meinen Hauptjob weiterführen und gleichzeitig Luveni aufbauen.',
      p4: 'Mein technisches Verständnis hilft mir dabei sehr. Diese Website habe ich zum Beispiel innerhalb weniger Tage selbst gebaut, ohne Agentur und mit ziemlich kleinem Budget. KI unterstützt mich dabei, Prozesse zu beschleunigen und den digitalen Aufwand möglichst klein zu halten.',
      p5: 'Denn KI macht vieles schneller, aber nicht automatisch besser. Die Ideen, die Haltung und die Entscheidungen bleiben bei mir. Auf LinkedIn teile ich deshalb offen, wie ich Luveni mithilfe von KI und Agentensystemen aufbaue, was funktioniert, was nicht und welche Learnings ich dabei sammle.',
      p6: 'So kann möglichst viel meiner Zeit in das fließen, worum es eigentlich geht: die Arbeit mit den Katzen vor Ort 💛',
      linkedInText: 'Auf LinkedIn siehst du, was ich beruflich schon alles gemacht habe. Dort schreibe ich darüber, wie KI dabei hilft, eigene kleine Projekte mit wenig Budget aufzubauen.',
      linkedInUrl: 'https://www.linkedin.com/in/c%C3%A9lia-rodrigues-32847b214/',
      backHome: 'Zurück zur Startseite',
    },

    // Contact Section
    contact: {
      intro: 'Du hast Fragen, interessierst dich für eine Katze oder möchtest mich einfach irgendwie unterstützen?',
      title: 'SCHREIB MIR GERNE',
      successTitle: 'Vielen Dank!',
      successDesc: 'Deine Nachricht wurde erfolgreich gesendet. Ich melde mich so schnell wie möglich persönlich bei dir.',
      sendAnother: 'Weitere Nachricht senden',
      labelName: 'Name *',
      placeholderName: 'Dein vollständiger Name',
      labelEmail: 'E-Mail Adresse *',
      placeholderEmail: 'deine@email.de',
      labelPhone: 'Telefonnummer (optional)',
      placeholderPhone: '+49 123 456789',
      labelSubject: 'Betreff *',
      labelMessage: 'Deine Nachricht *',
      placeholderMessage: 'Schreibe mir deine Fragen oder Wünsche...',
      submitting: 'WIRD GESENDET...',
      submit: 'NACHRICHT ABSENDEN',
    },

    // Footer
    footer: {
      desc: 'Ein kleines, lokales Katzenprojekt in Nordportugal. Einfach ich, die versucht, dort zu helfen, wo\'s gerade nötig ist.',
      navTitle: 'Navigation',
      contactTitle: 'Kontakt und Impressum',
      location: 'Ein kleines Dorf bei Guimarães, Portugal & Deutschland',
      rights: 'Alle Rechte vorbehalten.',
    },

    // Cat Modal
    modal: {
      vaccinated: '✓ Geimpft',
      neutered: '✓ Kastriert',
      chipped: '✓ Gechipt',
      euPass: '✓ EU-Pass',
      charTitle: 'Charakter und Geschichte',
      close: 'Schließen',
      inquire: 'Anfragen / Adoptieren',
      ageLabel: 'Alter:',
      genderLabel: 'Geschlecht:',
      statusLabel: 'Status:',
    },

    // Cat Item Translation Mapper
    cats: {
      'cat-1': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'weiblich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['In Vorbereitung', 'Schützling'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
      'cat-2': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'männlich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['In Vorbereitung', 'Schützling'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
      'cat-3': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'männlich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['Siam-Mix', 'In Vorbereitung'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
      'cat-4': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'weiblich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['In Vorbereitung', 'Schützling'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
      'cat-5': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'männlich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['In Vorbereitung', 'Schützling'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
      'cat-6': {
        name: 'Hier steht bald ein Name',
        age: 'In Vorbereitung',
        gender: 'weiblich',
        status: 'Frei',
        location: 'Pflegestelle bei Guimarães (Portugal)',
        tags: ['In Vorbereitung', 'Schützling'],
        health: 'Tierärztlich versorgt, gechipt & geimpft',
        story: 'Hier kannst du ein paar Details zu der Katze lesen.',
        fullDescription: 'Hier kannst du ein paar Details zu der Katze lesen.',
        personality: ['In Vorbereitung'],
      },
    } as Record<string, any>,
  },

  pt: {
    // Header
    nav: {
      home: 'Início',
      about: 'Sobre a Luveni',
      cats: 'Adoção',
      donation: 'Doações',
      instagram: 'Instagram',
      aboutMe: 'Sobre mim',
      info: 'Info sobre Adoção',
      contact: 'Contacto',
      cta: 'Adoção de Gatos',
    },
    translateBtn: 'Auf Deutsch übersetzen',
    translateFlag: '🇩🇪',

    // Hero Slider
    hero: {
      slide1: 'Um pequeno projeto local para gatos na região de Guimarães.',
      slide2: 'De volta a Portugal. Pelos gatos que não consegui esquecer.',
      slide3: 'Pequenos protegidos procuram um lar aqui.',
      cta: 'Estes protegidos procuram um lar cheio de amor.',
    },

    // Project Intro
    intro: {
      tagline: '',
      title: 'SOBRE A LUVENI',
      subtitle: 'Tudo começou com uma pequena gatinha.',
      paragraphs: [
        'Há um ano passei vários meses em Portugal a fazer uma workation. Numa pequena aldeia na região de Guimarães, encontrei uma gatinha com cerca de quatro semanas. Estava doente, muito pequena e eu sabia que não a podia simplesmente deixar para trás.',
        'Tratei dela, levei-a ao veterinário e mais tarde levei-a comigo para a Alemanha. Hoje chama-se Veni. Ela é a razão pela qual a Luveni existe.',
        'De volta à Alemanha, não consegui esquecer os outros gatos daquela aldeia. Por isso, voltei a Portugal. Desta vez não para férias ou workation, mas por vários meses – com o desejo de descobrir como posso ajudar os gatos a longo prazo.',
        'Juntamente com o abrigo local, quero esterilizar o maior número possível de gatos, para que nasçam cada vez menos gatinhos na rua. Os gatos adultos devem permanecer no seu ambiente habitual e ser alimentados regularmente. Para os gatinhos jovens, desejo famílias onde possam crescer em segurança.',
        'A Luveni é um pequeno projeto privado meu. Se conseguir ajudar apenas alguns gatos, para mim já terá valido a pena. Muito se desenvolve pelo caminho e é isso que lhe dá vida.',
        'Partilho este caminho no Instagram porque espero poder motivar outras pessoas. Porque por vezes, projetos muito pequenos podem fazer uma grande diferença.'
      ],
      calloutTitle: 'O que quero construir aqui no terreno',
      pillar1Title: 'Esterilizações',
      pillar1Desc: 'Juntamente com o abrigo local, quero contribuir para reduzir a longo prazo o número de gatos de rua.',
      pillar2Title: 'Alimentação e Cuidados',
      pillar2Desc: 'Os gatos adultos devem ficar no seu território habitual. O meu objetivo é alimentá-los regularmente e organizar cuidados médicos quando necessário.',
      pillar3Title: 'Adoção',
      pillar3Desc: 'Para os gatinhos, desejo famílias que lhes deem um início de vida seguro e com muito amor. Por isso procuro pessoas que queiram adotar um gato. E se já moras perto de Guimarães, ainda melhor: vem visitar e conhece os gatos pessoalmente!',
      cta: 'CONHECER OS GATOS',
    },

    // Cat Adoption Grid
    catsGrid: {
      tagline: 'GATOS ACOLHIDOS EM PORTUGAL',
      title: 'ADOÇÃO',
      more: 'MAIS »',
      bottomCta: 'Gostarias de doar algum dinheiro para este projeto?',
      photoPlaceholder: 'Em breve verás aqui a foto de um gato que podes adotar.',
      siamNoticeTitle: 'O que gostaria de te dizer sobre os gatos Siameses...',
      siamNoticeDesc: 'Não te admires de ver por aqui vários gatos cruzados de Siamês – esta raça é muito comum na aldeia. É muito importante saberes que, embora sejam incrivelmente fofos, têm um caráter particularmente apegado, carinhoso e que exige muita atenção. Por favor, informa-te bem sobre esta raça antes de adotar! 🤎',
    },

    // GoFundMe Donation Section
    donation: {
      tagline: '',
      title: 'Alguns gatos têm pessoas que os amam. Mas a esterilização ainda está pendente...',
      intro: 'O abrigo local já esteriliza e cuida dos gatos de rua sem dono, mas há na aldeia algumas pessoas carinhosas que acolheram gatos de rua e agora não têm possibilidade financeira de suportar a esterilização.',
      detailsText1: 'As pessoas aí ganham em média cerca de 900 – 1.000 Euros por mês. A esterilização de um gato macho custa entre 100 – 150 Euros e a de uma gata fêmea cerca de 300 Euros. Isto representa uma enorme carga financeira para muitos residentes.',
      detailsText2: 'Por isso, estou a angariar fundos através da minha campanha no GoFundMe para financiar as esterilizações dos gatos que já têm uma família, mas têm acesso ao exterior. Assim evita-se que nasçam mais gatinhos nas ruas.',
      gratitude: 'Agradeço do fundo do coração cada doação! 🤎',
      btnText: 'DOAR AGORA NO GOFUNDME »',
      btnSubtext: 'Redirecionamento seguro para a campanha GoFundMe',
    },

    // Adoption Info Section
    adoptionInfo: {
      calloutTitle: 'O meu desejo de coração',
      calloutDesc: 'Os gatos são muitas vezes considerados animais simples. No entanto, precisam de muito mais do que comida duas vezes por dia e alguns minutos de brincadeira. Precisam de atenção, proximidade e pessoas que tenham realmente tempo para eles. Para mim, os gatos de apartamento não devem viver sozinhos, mas sim com outro gato ao seu lado.\n\nProcuro famílias para os gatos que os vejam pelo que são a meus olhos: membros da família 🤎',
      calloutBtn: 'ENTRAR EM CONTACTO AGORA',
      mainTitle: 'APAIXONASTE-TE LOGO?',
      subtext: 'Assim funcionaria uma adoção...',
      steps: [
        {
          title: 'Apresentação inicial',
          desc: 'Antes de um gato se mudar, conversamos com calma por telefone, videochamada ou pessoalmente. Quero perceber como vives, o que desejas e se sabes o que realmente significa adotar um gato. Tão importante para mim é que possas fazer todas as perguntas que tenhas no coração.\n\nE se já moras perto de Guimarães, ainda melhor: vem visitar e conhece os gatos pessoalmente!'
        },
        {
          title: 'Combina bem para todos?',
          desc: 'Se ambos sentirmos que combina bem, avançamos. É importante para mim que estes gatos vão para um lar cheio de amor, onde estejam seguros e recebam muita atenção.'
        },
        {
          title: 'Entrega em Portugal ou viagem para a Alemanha',
          desc: 'Se moras em Portugal, combinamos a entrega diretamente no local. Se a viagem for para a Alemanha, vemos juntos qual a melhor forma de organizar o transporte.'
        },
        {
          title: 'Contrato de adoção e muito amor',
          desc: 'Antes da entrega ou viagem, trato de tudo o que é necessário – vacinas, microchip, passaporte UE e contrato de adoção.\n\nE quando o teu gato chegar à tua casa, mais um gato de rua conseguiu um lar cheio de amor. 💛'
        }
      ]
    },

    // Instagram Section
    instagram: {
      title: 'Positive Vibes de Portugal',
      subtitle: 'No Instagram tens ainda mais detalhes sobre o meu trabalho no terreno e o meu dia a dia com a Veni e o Lux 😻, que me acompanharam durante cinco meses para Portugal. Acompanha como uma ideia ganha vida!',
      moreBtn: 'Ver mais publicações',
      followBtn: 'Seguir no Instagram (@lu.veni)',
      openPost: 'Abrir publicação',
      close: 'Fechar',
      bioTitle: 'LUVENI 😸 🤎',
      bioPoint1: 'projeto de gatos organizado de forma privada',
      bioPoint2: 'numa aldeia perto de Guimarães 🇵🇹',
      bioPoint3: 'positive Vibes only 💛',
      startingNoticeTitle: 'Estou a começar agora no meu canal do Instagram!',
      startingNoticeText: 'Esta secção vai encher-se em breve com as minhas publicações do Instagram. Segue-me no Instagram para estares a par de tudo desde o início!',
      postsCount: '0 Publicações',
      followersCount: '4 Seguidores',
      followingCount: '0 A seguir',
    },

    // About Me & Main Work Section
    aboutMe: {
      bannerText: 'Queres saber mais sobre mim pessoalmente?',
      bannerBtn: 'Saber mais',
      title: 'SOBRE MIM',
      subtitle: 'Na verdade, sou AI Manager.',
      p1: 'Tenho 30 anos, vivo em Hamburgo e estudei primeiro Ciência Política e mais tarde Informática de Comunicação Social. Dois cursos bastante diferentes, mas que hoje se complementam perfeitamente. Porque o que mais me interessa é como as pessoas, a comunicação e a tecnologia se interligam.',
      p2: 'Hoje trabalho como AI Manager na área de Marketing para uma grande instituição de ensino. O meu trabalho é uma mistura de automação, sistemas de agentes de IA, web design e de como a IA pode ser verdadeiramente útil no dia a dia. E adoro tudo nisso.',
      p3: 'A minha empresa permite-me trabalhar até seis meses por ano a partir do estrangeiro dentro da UE. É só por isso que posso passar vários meses em Portugal, continuar o meu trabalho principal e simultaneamente construir o Luveni.',
      p4: 'A minha compreensão técnica ajuda-me muito nisso. Por exemplo, construí este site em poucos dias por mim mesma, sem agência e com um orçamento bastante reduzido. A IA apoia-me a acelerar processos e a manter o esforço digital o menor possível.',
      p5: 'Porque a IA torna muitas coisas mais rápidas, mas não automaticamente melhores. As ideias, a atitude e as decisões continuam a ser minhas. No LinkedIn partilho abertamente como construo o Luveni com a ajuda da IA e de sistemas de agentes, o que funciona, o que não funciona e as aprendizagens que vou reunindo.',
      p6: 'Para que a maior parte do meu tempo possa ir para o que realmente importa: o trabalho com os gatos no terreno 💛',
      linkedInText: 'No LinkedIn podes ver tudo o que já fiz profissionalmente. Lá escrevo sobre como a IA ajuda a construir pequenos projetos próprios com pouco orçamento.',
      linkedInUrl: 'https://www.linkedin.com/in/c%C3%A9lia-rodrigues-32847b214/',
      backHome: 'Voltar à página inicial',
    },

    // Contact Section
    contact: {
      intro: 'Tens dúvidas, estás interessado num gato ou gostarias de apoiar de alguma forma?',
      title: 'ESCREVE-ME',
      successTitle: 'Muito obrigada!',
      successDesc: 'A tua mensagem foi enviada com sucesso. Entrarei em contacto contigo pessoalmente o mais brevemente possível.',
      sendAnother: 'Enviar outra mensagem',
      labelName: 'Nome *',
      placeholderName: 'O teu nome completo',
      labelEmail: 'Endereço de E-mail *',
      placeholderEmail: 'oteuemail@exemplo.com',
      labelPhone: 'Número de Telefone (opcional)',
      placeholderPhone: '+351 912 345 678',
      labelSubject: 'Assunto *',
      labelMessage: 'A tua mensagem *',
      placeholderMessage: 'Escreve-me as tuas dúvidas ou pedidos...',
      submitting: 'A ENVIAR...',
      submit: 'ENVIAR MENSAGEM',
    },

    // Footer
    footer: {
      desc: 'Um pequeno projeto local para gatos no Norte de Portugal. Simplesmente eu a tentar ajudar onde é preciso.',
      navTitle: 'Navegação',
      contactTitle: 'Contacto e Ficha Técnica',
      location: 'Pequena aldeia perto de Guimarães, Portugal e Alemanha',
      rights: 'Todos os direitos reservados.',
    },

    // Cat Modal
    modal: {
      vaccinated: '✓ Vacinado/a',
      neutered: '✓ Esterilizado/a',
      chipped: '✓ Com Chip',
      euPass: '✓ Passaporte UE',
      charTitle: 'Caráter e História',
      close: 'Fechar',
      inquire: 'Pedir Informações / Adotar',
      ageLabel: 'Idade:',
      genderLabel: 'Género:',
      statusLabel: 'Estado:',
    },

    // Cat Item Translation Mapper
    cats: {
      'cat-1': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'fêmea',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Em preparação', 'Gatinho'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
      'cat-2': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'macho',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Em preparação', 'Gatinho'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
      'cat-3': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'macho',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Cruzado de Siamês', 'Em preparação'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
      'cat-4': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'fêmea',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Em preparação', 'Gatinho'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
      'cat-5': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'macho',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Em preparação', 'Gatinho'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
      'cat-6': {
        name: 'Em breve estará aqui um nome',
        age: 'Em preparação',
        gender: 'fêmea',
        status: 'Livre',
        location: 'Família de Acolhimento em Guimarães (Portugal)',
        tags: ['Em preparação', 'Gatinho'],
        health: 'Cuidados veterinários, chip e vacinas',
        story: 'Aqui poderás ler alguns detalhes sobre o gato.',
        fullDescription: 'Aqui poderás ler alguns detalhes sobre o gato.',
        personality: ['Em preparação'],
      },
    } as Record<string, any>,
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: typeof translations['de'];
  getCatData: (cat: Cat) => Cat;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('de');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'de' ? 'pt' : 'de'));
  };

  const currentT = translations[language];

  const getCatData = (originalCat: Cat): Cat => {
    const translatedCatMap = currentT.cats[originalCat.id];
    if (!translatedCatMap) return originalCat;

    return {
      ...originalCat,
      name: translatedCatMap.name || originalCat.name,
      age: translatedCatMap.age || originalCat.age,
      gender: (translatedCatMap.gender as 'männlich' | 'weiblich') || originalCat.gender,
      status: (translatedCatMap.status as any) || originalCat.status,
      location: translatedCatMap.location || originalCat.location,
      tags: translatedCatMap.tags || originalCat.tags,
      health: translatedCatMap.health || originalCat.health,
      story: translatedCatMap.story || originalCat.story,
      fullDescription: translatedCatMap.fullDescription || originalCat.fullDescription,
    };
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t: currentT, getCatData }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
