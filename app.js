/**
 * SpotiGuess - Core Game Engine & Audio Manager (iOS Mobile Optimized)
 * 
 * Architecture:
 * - Hybrid Music Engine via Apple iTunes Search API (public previewUrl .m4a stream)
 * - Native HTML5 Audio singleton with exact millisecond pauses
 * - Dynamic color theming: Player A (Emerald Green #1db954) vs Player B (Vivid Purple #8b5cf6)
 * - Single Player & 1 vs 1 Local Pass & Play multiplayer
 */

// ============================================================================
// 1. DATABASE BRANI PER CATEGORIE ITALIANE
// ============================================================================
const CATEGORIES_DATA = [
  {
    id: 'misto',
    name: 'Misto Italiano',
    icon: '🇮🇹',
    description: 'Il meglio della musica italiana con brani sempre casuali',
    searchQueries: ['musica italiana', 'top hit italia', 'canzoni italiane', 'grandi successi italiani', 'tormentoni italia'],
    featuredArtists: ['Marco Mengoni', 'Annalisa', 'Lazza', 'Geolier', 'Mahmood', 'Elodie', 'BLANCO', 'Vasco Rossi', 'Ligabue', 'Pinguini Tattici Nucleari', 'Tananai', 'Emma', 'The Kolors', 'Cesare Cremonini', 'Laura Pausini', 'Fedez', 'Ernia', 'Sfera Ebbasta', 'Mina', 'Lucio Battisti', 'Fabrizio De André', 'Rino Gaetano', 'Zucchero', 'Eros Ramazzotti', 'Jovanotti'],
    tracks: [
      { id: 'm1', title: 'Due Vite', artist: 'Marco Mengoni', year: '2023' },
      { id: 'm2', title: 'Sinceramente', artist: 'Annalisa', year: '2024' },
      { id: 'm3', title: 'Tango', artist: 'Tananai', year: '2023' },
      { id: 'm4', title: 'Cenere', artist: 'Lazza', year: '2023' },
      { id: 'm5', title: 'Italodisco', artist: 'The Kolors', year: '2023' },
      { id: 'm6', title: 'La Noia', artist: 'Angelina Mango', year: '2024' },
      { id: 'm7', title: 'Alba Chiara', artist: 'Vasco Rossi', year: '1979' },
      { id: 'm8', title: 'Brividi', artist: 'Mahmood & BLANCO', year: '2022' },
      { id: 'm9', title: 'Zitti e Buoni', artist: 'Måneskin', year: '2021' },
      { id: 'm10', title: 'I p’ me, tu p’ te', artist: 'Geolier', year: '2024' },
      { id: 'm11', title: 'Pastello Bianco', artist: 'Pinguini Tattici Nucleari', year: '2020' },
      { id: 'm12', title: 'Mon Amour', artist: 'Annalisa', year: '2023' },
      { id: 'm13', title: 'Bellissima', artist: 'Annalisa', year: '2022' },
      { id: 'm14', title: 'Pazza Musica', artist: 'Marco Mengoni & Elodie', year: '2023' },
      { id: 'm15', title: 'Superclassico', artist: 'Ernia', year: '2020' },
      { id: 'm16', title: 'Tuta Gold', artist: 'Mahmood', year: '2024' },
      { id: 'm17', title: 'Apnea', artist: 'Emma', year: '2024' },
      { id: 'm18', title: 'Un Briciolo Di Allegria', artist: 'BLANCO & Mina', year: '2023' }
    ]
  },
  {
    id: 'pop',
    name: 'Pop Italiana',
    icon: '🎤',
    description: 'I grandi successi pop, tormentoni e classifiche radio',
    searchQueries: ['pop italiano', 'musica pop italiana', 'hit pop italia', 'top pop italia'],
    featuredArtists: ['Annalisa', 'Elodie', 'Marco Mengoni', 'Cesare Cremonini', 'Laura Pausini', 'The Kolors', 'Fedez', 'Emma', 'Giorgia', 'Ultimo', 'BLANCO', 'Madame', 'Angelina Mango', 'Mahmood', 'Irama', 'Giusy Ferreri', 'Noemi', 'Loredana Bertè', 'Alessandra Amoroso', 'Tommaso Paradiso', 'Tiziano Ferro', 'Max Pezzali', 'Biagio Antonacci', 'Francesca Michielin', 'Levante'],
    tracks: [
      { id: 'p1', title: 'Bellissima', artist: 'Annalisa', year: '2022' },
      { id: 'p2', title: 'Due Vite', artist: 'Marco Mengoni', year: '2023' },
      { id: 'p3', title: 'Sinceramente', artist: 'Annalisa', year: '2024' },
      { id: 'p4', title: 'Bagno a mezzanotte', artist: 'Elodie', year: '2022' },
      { id: 'p5', title: 'Tribale', artist: 'Elodie', year: '2022' },
      { id: 'p6', title: 'Italodisco', artist: 'The Kolors', year: '2023' },
      { id: 'p7', title: 'La Noia', artist: 'Angelina Mango', year: '2024' },
      { id: 'p8', title: 'Mille', artist: 'Fedez, Achille Lauro & Orietta Berti', year: '2021' },
      { id: 'p9', title: 'Disco Paradise', artist: 'Fedez, Annalisa & Articolo 31', year: '2023' },
      { id: 'p10', title: '50 Special', artist: 'Lùnapop', year: '1999' },
      { id: 'p11', title: 'Marmellata #25', artist: 'Cesare Cremonini', year: '2005' },
      { id: 'p12', title: 'Ti dedico il silenzio', artist: 'Ultimo', year: '2018' },
      { id: 'p13', title: 'I Pianeti', artist: 'Ultimo', year: '2017' },
      { id: 'p14', title: 'Nostalgia', artist: 'BLANCO', year: '2022' },
      { id: 'p15', title: 'Mi fiderò', artist: 'Marco Mengoni & Madame', year: '2021' },
      { id: 'p16', title: 'Taxi sulla Luna', artist: 'Tony Effe & Emma', year: '2023' }
    ]
  },
  {
    id: 'rock',
    name: 'Rock Italiano',
    icon: '🎸',
    description: 'Chitarre elettriche, Vasco, Måneskin e leggende rock',
    searchQueries: ['rock italiano', 'rock italia', 'classici rock italia', 'hard rock italiano'],
    featuredArtists: ['Måneskin', 'Vasco Rossi', 'Ligabue', 'Litfiba', 'Negramaro', 'Subsonica', 'Marlene Kuntz', 'Afterhours', 'Piero Pelù', 'PFM', 'Gianna Nannini', 'Le Vibrazioni', 'Modà', 'Fast Animals and Slow Kids', 'Zen Circus', 'Edoardo Bennato', 'CCCP', 'Verdena', 'Negrita', 'Bluvertigo'],
    tracks: [
      { id: 'rk1', title: 'Zitti e Buoni', artist: 'Måneskin', year: '2021' },
      { id: 'rk2', title: 'Albachiara', artist: 'Vasco Rossi', year: '1979' },
      { id: 'rk3', title: 'Siamo solo noi', artist: 'Vasco Rossi', year: '1981' },
      { id: 'rk4', title: 'Certe Notti', artist: 'Ligabue', year: '1995' },
      { id: 'rk5', title: 'Urlando contro il cielo', artist: 'Ligabue', year: '1991' },
      { id: 'rk6', title: 'Mentre tutto scorre', artist: 'Negramaro', year: '2005' },
      { id: 'rk7', title: 'Regina di cuori', artist: 'Litfiba', year: '1997' },
      { id: 'rk8', title: 'Spitfire', artist: 'Litfiba', year: '1995' },
      { id: 'rk9', title: 'I Wanna Be Your Slave', artist: 'Måneskin', year: '2021' },
      { id: 'rk10', title: 'Nuotando nell’aria', artist: 'Marlene Kuntz', year: '1994' },
      { id: 'rk11', title: 'Tutti i miei sbagli', artist: 'Subsonica', year: '2000' },
      { id: 'rk12', title: 'Rewind', artist: 'Vasco Rossi', year: '1999' },
      { id: 'rk13', title: 'Balliamo sul mondo', artist: 'Ligabue', year: '1990' },
      { id: 'rk14', title: 'A che ora è la fine del mondo?', artist: 'Ligabue', year: '1994' },
      { id: 'rk15', title: 'Torna a casa', artist: 'Måneskin', year: '2018' }
    ]
  },
  {
    id: 'rap',
    name: 'Rap Italiano',
    icon: '🧢',
    description: 'I numeri 1 della scena rap, trap, drill e urban',
    searchQueries: ['rap italiano', 'trap italia', 'hip hop italiano', 'urban italia', 'rap italia'],
    featuredArtists: ['Marracash', 'Guè', 'Sfera Ebbasta', 'Lazza', 'Geolier', 'Shiva', 'Tedua', 'Fabri Fibra', 'Salmo', 'Ernia', 'Baby Gang', 'Simba La Rue', 'Tony Effe', 'Kid Yugi', 'Artie 5ive', 'Paky', 'Capo Plaza', 'Rkomi', 'Bresh', 'Massimo Pericolo', 'Noyz Narcos', 'Nitro', 'Emis Killa', 'Villabanks', 'Rhove', 'Finesse'],
    tracks: [
      { id: 'rp1', title: 'Cenere', artist: 'Lazza', year: '2023' },
      { id: 'rp2', title: 'I p’ me, tu p’ te', artist: 'Geolier', year: '2024' },
      { id: 'rp3', title: 'Infinity Love', artist: 'Marracash & Guè', year: '2021' },
      { id: 'rp4', title: 'Crazy Love', artist: 'Marracash', year: '2021' },
      { id: 'rp5', title: 'Piove', artist: 'Lazza & Sfera Ebbasta', year: '2022' },
      { id: 'rp6', title: 'Calcolatrici', artist: 'Sfera Ebbasta, Baby Gang, Geolier & Simba La Rue', year: '2023' },
      { id: 'rp7', title: 'Superclassico', artist: 'Ernia', year: '2020' },
      { id: 'rp8', title: 'Hoe', artist: 'Tedua & Sfera Ebbasta', year: '2023' },
      { id: 'rp9', title: 'Appartengo', artist: 'Fabri Fibra & Massimo Pericolo', year: '2022' },
      { id: 'rp10', title: 'Tranne Te', artist: 'Fabri Fibra', year: '2010' },
      { id: 'rp11', title: '100 Messaggi', artist: 'Lazza', year: '2024' },
      { id: 'rp12', title: 'Il cielo nella stanza', artist: 'Salmo', year: '2018' },
      { id: 'rp13', title: '90MIN', artist: 'Salmo', year: '2018' },
      { id: 'rp14', title: 'Biscotti', artist: 'Guè', year: '2023' },
      { id: 'rp15', title: 'Come Vuole Dio', artist: 'Geolier', year: '2023' },
      { id: 'rp16', title: 'Gelosa', artist: 'Finesse ft. Shiva, Sfera Ebbasta & Guè', year: '2023' },
      { id: 'rp17', title: 'Cadillac', artist: 'Boro & Artie 5ive', year: '2023' },
      { id: 'rp18', title: 'Cookies N’ Cream', artist: 'Guè, Anna & Sfera Ebbasta', year: '2023' },
      { id: 'rp19', title: 'Auto Blu', artist: 'Shiva & Eiffel 65', year: '2020' },
      { id: 'rp20', title: 'Bambina', artist: 'Sfera Ebbasta', year: '2023' }
    ]
  },
  {
    id: 'cantautori',
    name: 'Cantautori',
    icon: '📻',
    description: 'La poesia in musica: Battisti, Dalla, De André e De Gregori',
    searchQueries: ['cantautori italiani', 'canzone d autore italiana', 'grandi cantautori italiani'],
    featuredArtists: ['Fabrizio De André', 'Lucio Battisti', 'Lucio Dalla', 'Rino Gaetano', 'Francesco De Gregori', 'Franco Battiato', 'Pino Daniele', 'Francesco Guccini', 'Claudio Baglioni', 'Antonello Venditti', 'Renato Zero', 'Roberto Vecchioni', 'Edoardo Bennato', 'Ivano Fossati', 'Paolo Conte', 'Giorgio Gaber', 'Luigi Tenco', 'Bruno Lauzi'],
    tracks: [
      { id: 'c1', title: 'Il mio canto libero', artist: 'Lucio Battisti', year: '1972' },
      { id: 'c2', title: 'La canzone del sole', artist: 'Lucio Battisti', year: '1971' },
      { id: 'c3', title: 'Bocca di Rosa', artist: 'Fabrizio De André', year: '1967' },
      { id: 'c4', title: 'La canzone di Marinella', artist: 'Fabrizio De André', year: '1964' },
      { id: 'c5', title: 'Caruso', artist: 'Lucio Dalla', year: '1986' },
      { id: 'c6', title: 'L’anno che verrà', artist: 'Lucio Dalla', year: '1979' },
      { id: 'c7', title: 'Ma il cielo è sempre più blu', artist: 'Rino Gaetano', year: '1975' },
      { id: 'c8', title: 'Gianna', artist: 'Rino Gaetano', year: '1978' },
      { id: 'c9', title: 'A mano a mano', artist: 'Rino Gaetano', year: '1981' },
      { id: 'c10', title: 'Generale', artist: 'Francesco De Gregori', year: '1978' },
      { id: 'c11', title: 'La donna cannone', artist: 'Francesco De Gregori', year: '1983' },
      { id: 'c12', title: 'La cura', artist: 'Franco Battiato', year: '1996' },
      { id: 'c13', title: 'Centro di gravità permanente', artist: 'Franco Battiato', year: '1981' },
      { id: 'c14', title: 'Napule è', artist: 'Pino Daniele', year: '1977' },
      { id: 'c15', title: 'Quello che non ho', artist: 'Fabrizio De André', year: '1981' }
    ]
  },
  {
    id: 'sanremo',
    name: 'Sanremo Hits',
    icon: '💐',
    description: 'I capolavori che hanno fatto la storia dell’Ariston',
    searchQueries: ['festival di sanremo', 'sanremo 2024', 'sanremo 2023', 'sanremo 2022', 'vincitori sanremo'],
    featuredArtists: ['Marco Mengoni', 'Mahmood', 'Diodato', 'Francesco Gabbani', 'Ermal Meta', 'Il Volo', 'Emma', 'Arisa', 'Angelina Mango', 'Tananai', 'Annalisa', 'Geolier', 'Lazza', 'Ghali', 'Irama', 'Mr. Rain', 'Rose Villain', 'Clara', 'Loredana Bertè', 'Fiorella Mannoia', 'Giorgia', 'Elisa'],
    tracks: [
      { id: 's1', title: 'Due Vite', artist: 'Marco Mengoni', year: '2023' },
      { id: 's2', title: 'Brividi', artist: 'Mahmood & BLANCO', year: '2022' },
      { id: 's3', title: 'Zitti e Buoni', artist: 'Måneskin', year: '2021' },
      { id: 's4', title: 'Fai Rumore', artist: 'Diodato', year: '2020' },
      { id: 's5', title: 'Soldi', artist: 'Mahmood', year: '2019' },
      { id: 's6', title: 'Occidentali’s Karma', artist: 'Francesco Gabbani', year: '2017' },
      { id: 's7', title: 'Non Mi Avete Fatto Niente', artist: 'Ermal Meta & Fabrizio Moro', year: '2018' },
      { id: 's8', title: 'La Noia', artist: 'Angelina Mango', year: '2024' },
      { id: 's9', title: 'Tango', artist: 'Tananai', year: '2023' },
      { id: 's10', title: 'Sinceramente', artist: 'Annalisa', year: '2024' },
      { id: 's11', title: 'Tuta Gold', artist: 'Mahmood', year: '2024' },
      { id: 's12', title: 'Chiamami ancora amore', artist: 'Roberto Vecchioni', year: '2011' },
      { id: 's13', title: 'Grande Amore', artist: 'Il Volo', year: '2015' },
      { id: 's14', title: 'Luce (Tramonti a nord est)', artist: 'Elisa', year: '2001' },
      { id: 's15', title: 'Come saprei', artist: 'Giorgia', year: '1995' }
    ]
  },
  {
    id: 'indie',
    name: 'Indie Italiano',
    icon: '🕶️',
    description: 'Dall’underground ai palazzetti: Calcutta, Gazzelle & Co.',
    searchQueries: ['indie italiano', 'musica indie italiana', 'indie pop italia', 'itpop'],
    featuredArtists: ['Calcutta', 'Gazzelle', 'Coez', 'Pinguini Tattici Nucleari', 'Fulminacci', 'Coma_Cose', 'Franco126', 'Frah Quintale', 'Carl Brave', 'Canova', 'Giorgio Poi', 'Motta', 'Ex-Otago', 'Colapesce', 'Dimartino', 'Ariete', 'Chiello'],
    tracks: [
      { id: 'i1', title: 'Oroscopo', artist: 'Calcutta', year: '2016' },
      { id: 'i2', title: 'Paracetamolo', artist: 'Calcutta', year: '2018' },
      { id: 'i3', title: 'Pesto', artist: 'Calcutta', year: '2018' },
      { id: 'i4', title: 'Destri', artist: 'Gazzelle', year: '2020' },
      { id: 'i5', title: 'Non sei tu', artist: 'Gazzelle', year: '2017' },
      { id: 'i6', title: 'La musica non c’è', artist: 'Coez', year: '2017' },
      { id: 'i7', title: 'È sempre bello', artist: 'Coez', year: '2019' },
      { id: 'i8', title: 'Ringo Starr', artist: 'Pinguini Tattici Nucleari', year: '2020' },
      { id: 'i9', title: 'Pastello Bianco', artist: 'Pinguini Tattici Nucleari', year: '2020' },
      { id: 'i10', title: 'Giovani Wannabe', artist: 'Pinguini Tattici Nucleari', year: '2022' },
      { id: 'i11', title: 'Tommaso', artist: 'Fulminacci', year: '2019' },
      { id: 'i12', title: 'Fiamme negli occhi', artist: 'Coma_Cose', year: '2021' },
      { id: 'i13', title: 'L’addio', artist: 'Coma_Cose', year: '2023' },
      { id: 'i14', title: 'Stanza Singola', artist: 'Franco126 & Tommaso Paradiso', year: '2019' },
      { id: 'i15', title: 'Post Concerto', artist: 'Coma_Cose', year: '2018' }
    ]
  }
  ,
  {
    id: 'napoli',
    name: 'Napoli & Neomelodico',
    icon: '🌋',
    description: 'Geolier, Rocco Hunt, Pino Daniele e classici napoletani',
    searchQueries: ['musica napoletana', 'neomelodico', 'rap napoletano', 'canzoni napoletane'],
    featuredArtists: ['Geolier', 'Rocco Hunt', 'Clementino', 'Pino Daniele', 'Liberato', 'Gigi D’Alessio', 'Nino D’Angelo', 'Franco Ricciardi', 'Gianni Celeste'],
    tracks: [
      { id: 'na1', title: 'I p’ me, tu p’ te', artist: 'Geolier', year: '2024' },
      { id: 'na2', title: 'Nu juorno buono', artist: 'Rocco Hunt', year: '2014' },
      { id: 'na3', title: 'Napule è', artist: 'Pino Daniele', year: '1977' },
      { id: 'na4', title: 'Nove maggio', artist: 'Liberato', year: '2017' },
      { id: 'na5', title: 'Quando sono lontano', artist: 'Clementino', year: '2015' },
      { id: 'na6', title: 'Non dirgli mai', artist: 'Gigi D’Alessio', year: '2000' },
      { id: 'na7', title: 'Senza giacca e cravatta', artist: 'Nino D’Angelo', year: '1982' },
      { id: 'na8', title: 'Ancora', artist: 'Eduardo De Crescenzo', year: '1981' },
      { id: 'na9', title: 'A un passo dalla luna', artist: 'Rocco Hunt & Ana Mena', year: '2020' },
      { id: 'na10', title: 'Je sto vicino a te', artist: 'Pino Daniele', year: '1979' },
      { id: 'na11', title: 'Episodio d’amore', artist: 'Geolier', year: '2024' },
      { id: 'na12', title: 'O’ mar for', artist: 'Clementino', year: '2013' },
      { id: 'na13', title: 'Tu t’e scurdat’ ’e me', artist: 'Liberato', year: '2017' },
      { id: 'na14', title: 'Me staje appennenn’ amò', artist: 'Liberato', year: '2018' },
      { id: 'na15', title: 'Quanno chiove', artist: 'Pino Daniele', year: '1980' }
    ]
  },
  {
    id: 'rap-nuovo',
    name: 'Rap 2020-2026',
    icon: '🔥',
    description: 'Tony Boy, Kid Yugi, Shiva, Tedua e nuova scena',
    searchQueries: ['rap italiano 2024', 'trap italiana', 'hip hop italiano nuovo'],
    featuredArtists: ['Tony Boy', 'Kid Yugi', 'Shiva', 'Tedua', 'Sfera Ebbasta', 'Geolier', 'Lazza', 'Anna', 'Artie 5ive', 'Niky Savage'],
    tracks: [
      { id: 'rn1', title: 'Cenere', artist: 'Lazza', year: '2023' },
      { id: 'rn2', title: 'Tuta Gold', artist: 'Mahmood', year: '2024' },
      { id: 'rn3', title: 'I p’ me, tu p’ te', artist: 'Geolier', year: '2024' },
      { id: 'rn4', title: 'Red Light', artist: 'Tedua', year: '2023' },
      { id: 'rn5', title: '15 piani', artist: 'Sfera Ebbasta & Marracash', year: '2023' },
      { id: 'rn6', title: '30°C', artist: 'Anna', year: '2024' },
      { id: 'rn7', title: 'Take 5', artist: 'Shiva', year: '2022' },
      { id: 'rn8', title: 'Donna', artist: 'Kid Yugi', year: '2024' },
      { id: 'rn9', title: 'Gelosa', artist: 'Finesse ft. Shiva, Sfera Ebbasta & Guè', year: '2023' },
      { id: 'rn10', title: 'Cookies N’ Cream', artist: 'Guè, Anna & Sfera Ebbasta', year: '2023' },
      { id: 'rn11', title: 'Superclassico', artist: 'Ernia', year: '2020' },
      { id: 'rn12', title: 'Infinity Love', artist: 'Marracash & Guè', year: '2021' },
      { id: 'rn13', title: 'Auto Blu', artist: 'Shiva & Eiffel 65', year: '2020' },
      { id: 'rn14', title: 'Bambina', artist: 'Sfera Ebbasta', year: '2023' },
      { id: 'rn15', title: 'Hoe', artist: 'Tedua & Sfera Ebbasta', year: '2023' }
    ]
  },
  {
    id: 'tormentoni',
    name: 'Tormentoni Estivi',
    icon: '☀️',
    description: 'Le hit da spiaggia e da macchina con finestrini abbassati',
    searchQueries: ['tormentoni estate italiana', 'hit estate Italia', 'canzoni estive italiane'],
    featuredArtists: ['The Kolors', 'Annalisa', 'Baby K', 'Giusy Ferreri', 'Elodie', 'Fred De Palma', 'Boomdabash', 'Rocco Hunt', 'Takagi & Ketra', 'Fedez'],
    tracks: [
      { id: 'te1', title: 'Italodisco', artist: 'The Kolors', year: '2023' },
      { id: 'te2', title: 'Mon Amour', artist: 'Annalisa', year: '2023' },
      { id: 'te3', title: 'Roma-Bangkok', artist: 'Baby K & Giusy Ferreri', year: '2015' },
      { id: 'te4', title: 'Amore e Capoeira', artist: 'Takagi & Ketra, Giusy Ferreri & Sean Kingston', year: '2018' },
      { id: 'te5', title: 'Margarita', artist: 'Elodie & Marracash', year: '2019' },
      { id: 'te6', title: 'Una volta ancora', artist: 'Fred De Palma & Ana Mena', year: '2019' },
      { id: 'te7', title: 'Karaoke', artist: 'Boomdabash & Alessandra Amoroso', year: '2020' },
      { id: 'te8', title: 'A un passo dalla luna', artist: 'Rocco Hunt & Ana Mena', year: '2020' },
      { id: 'te9', title: 'Mille', artist: 'Fedez, Achille Lauro & Orietta Berti', year: '2021' },
      { id: 'te10', title: 'La Luna e la Gatta', artist: 'Takagi & Ketra, Tommaso Paradiso & Jovanotti', year: '2022' },
      { id: 'te11', title: 'Disco Paradise', artist: 'Fedez, Annalisa & Articolo 31', year: '2023' },
      { id: 'te12', title: 'Italiana', artist: 'J-Ax & Fedez', year: '2018' },
      { id: 'te13', title: 'Voglio ballare con te', artist: 'Baby K & Andrés Dvicio', year: '2017' },
      { id: 'te14', title: 'Non ti dico no', artist: 'Boomdabash & Loredana Bertè', year: '2018' },
      { id: 'te15', title: 'Bellissima', artist: 'Annalisa', year: '2022' }
    ]
  },
  {
    id: 'anni90',
    name: 'Anni ’90 & 883',
    icon: '📼',
    description: '883, Jovanotti, Articolo 31 e nostalgia vera',
    searchQueries: ['883 canzoni', 'musica italiana anni 90', 'hit italiane 1990'],
    featuredArtists: ['883', 'Max Pezzali', 'Jovanotti', 'Articolo 31', 'Vasco Rossi', 'Ligabue', 'Laura Pausini', 'Eros Ramazzotti', 'Giorgia'],
    tracks: [
      { id: 'n1', title: 'Hanno ucciso l’Uomo Ragno', artist: '883', year: '1992' },
      { id: 'n2', title: 'Come mai', artist: '883', year: '1993' },
      { id: 'n3', title: 'Sei un mito', artist: '883', year: '1993' },
      { id: 'n4', title: 'Nord sud ovest est', artist: '883', year: '1993' },
      { id: 'n5', title: 'Serenata rap', artist: 'Jovanotti', year: '1994' },
      { id: 'n6', title: 'L’ombelico del mondo', artist: 'Jovanotti', year: '1995' },
      { id: 'n7', title: 'Tranqi Funky', artist: 'Articolo 31', year: '1996' },
      { id: 'n8', title: 'Gli spari sopra', artist: 'Vasco Rossi', year: '1993' },
      { id: 'n9', title: 'Certe Notti', artist: 'Ligabue', year: '1995' },
      { id: 'n10', title: 'La solitudine', artist: 'Laura Pausini', year: '1993' },
      { id: 'n11', title: 'Più bella cosa', artist: 'Eros Ramazzotti', year: '1996' },
      { id: 'n12', title: 'Come saprei', artist: 'Giorgia', year: '1995' },
      { id: 'n13', title: 'Con un deca', artist: '883', year: '1992' },
      { id: 'n14', title: 'Rotta per casa di Dio', artist: '883', year: '1993' },
      { id: 'n15', title: 'La regola dell’amico', artist: '883', year: '1997' }
    ]
  },
  {
    id: 'sanremo-anni',
    name: 'Sanremo per Anno',
    icon: '💐',
    description: 'Vincitori e hit dell’Ariston, anno sempre in vista',
    searchQueries: ['Sanremo vincitori', 'festival di Sanremo canzoni', 'Sanremo hit'],
    featuredArtists: ['Marco Mengoni', 'Mahmood', 'Måneskin', 'Diodato', 'Francesco Gabbani', 'Angelina Mango', 'Annalisa', 'Tananai', 'Elisa', 'Giorgia'],
    tracks: [
      { id: 'sa1', title: 'Due Vite', artist: 'Marco Mengoni', year: '2023' },
      { id: 'sa2', title: 'Brividi', artist: 'Mahmood & BLANCO', year: '2022' },
      { id: 'sa3', title: 'Zitti e Buoni', artist: 'Måneskin', year: '2021' },
      { id: 'sa4', title: 'Fai Rumore', artist: 'Diodato', year: '2020' },
      { id: 'sa5', title: 'Soldi', artist: 'Mahmood', year: '2019' },
      { id: 'sa6', title: 'Non Mi Avete Fatto Niente', artist: 'Ermal Meta & Fabrizio Moro', year: '2018' },
      { id: 'sa7', title: 'Occidentali’s Karma', artist: 'Francesco Gabbani', year: '2017' },
      { id: 'sa8', title: 'Un giorno mi dirai', artist: 'Stadio', year: '2016' },
      { id: 'sa9', title: 'Grande Amore', artist: 'Il Volo', year: '2015' },
      { id: 'sa10', title: 'Controvento', artist: 'Arisa', year: '2014' },
      { id: 'sa11', title: 'L’essenziale', artist: 'Marco Mengoni', year: '2013' },
      { id: 'sa12', title: 'La Noia', artist: 'Angelina Mango', year: '2024' },
      { id: 'sa13', title: 'Sinceramente', artist: 'Annalisa', year: '2024' },
      { id: 'sa14', title: 'Tango', artist: 'Tananai', year: '2023' },
      { id: 'sa15', title: 'Chiamami ancora amore', artist: 'Roberto Vecchioni', year: '2011' }
    ]
  }

];

// ============================================================================
// 2. COSTANTI DI GIOCO E REGOLE
// ============================================================================
const Core = window.SpotiGuessCore;
const APP_VERSION = '1.1';
const STORAGE_KEYS = {
  customPlaylists: 'spotiguess_custom_playlists',
  profile: 'spotiguess_profile_v1',
  stats: 'spotiguess_stats_v1',
  leaderboard: 'spotiguess_leaderboard_v1',
  playedTracks: 'spotiguess_played_tracks_v1',
  dailyResults: 'spotiguess_daily_results_v1'
};
const ARTIST_MODES = ['Geolier', 'Tedua', 'Tony Boy', 'Sfera Ebbasta', 'Rocco Hunt', 'Shiva', 'Kid Yugi', 'Annalisa', 'Lazza', 'Mahmood'];

// 6 intervalli di ascolto: cambiano con la difficoltà, anno sempre visibile.
function stepsForDifficulty(difficulty) {
  const config = Core.DIFFICULTIES[difficulty] || Core.DIFFICULTIES.normal;
  return config.steps.map((seconds, index) => ({
    step: index + 1,
    seconds,
    ms: Math.round(seconds * 1000),
    label: `${seconds}s`,
    points: config.points[index]
  }));
}
const TIME_STEPS = stepsForDifficulty('normal');

const TOTAL_SONGS_PER_GAME = 10;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 48; // r=48 in SVG progress circle

// ============================================================================
// 3. HYBRID AUDIO ENGINE (Mobile iOS Native - Deezer JSONP & Apple iTunes)
// ============================================================================

const STOPWORDS = new Set([
  'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'uno', 'una',
  'di', 'a', 'da', 'in', 'con', 'su', 'per', 'tra', 'fra',
  'the', 'a', 'an', 'of', 'and', 'or', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'e', 'ed'
]);

function cleanTrackTitle(str) {
  if (!str) return '';
  return str
    .replace(/\(.*?\)/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/\s*-\s*remix.*$/i, '')
    .replace(/\s*-\s*single.*$/i, '')
    .replace(/\s*-\s*radio.*$/i, '')
    .replace(/\s*-\s*prod\..*$/i, '')
    .replace(/\s*-\s*feat\..*$/i, '')
    .replace(/\s*-\s*ft\..*$/i, '')
    .trim();
}

function normalizeTrackString(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

function getSignificantWords(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(w => w.length >= 2 && !STOPWORDS.has(w));
}

function isArtistMatchGlobal(searchedArtist, candidateArtist) {
  if (!searchedArtist) return true;
  if (!candidateArtist) return false;

  const sNorm = normalizeTrackString(searchedArtist);
  const cNorm = normalizeTrackString(candidateArtist);
  if (sNorm === cNorm) return true;
  if (cNorm.includes(sNorm) || sNorm.includes(cNorm)) return true;

  // Niente match per singola parola: Tony Boy non è Tony Effe.
  // Il nome completo deve comparire tra i crediti (feat./collaborazioni inclusi).
  const parts = candidateArtist.split(/\s*(?:,|&|\/|feat\.?|ft\.?|with|con)\s*/i)
    .map(p => normalizeTrackString(p)).filter(Boolean);
  return parts.some(p => p === sNorm);
}

function isTitleMatchGlobal(searchedTitle, candidateTitle) {
  if (!searchedTitle || !candidateTitle) return false;

  const sClean = cleanTrackTitle(searchedTitle);
  const cClean = cleanTrackTitle(candidateTitle);

  const sNorm = normalizeTrackString(sClean);
  const cNorm = normalizeTrackString(cClean);

  if (!sNorm || !cNorm) return false;

  // 1. Uguaglianza esatta dopo pulizia
  if (sNorm === cNorm) return true;

  // 2. Substring con rapporto lunghezza elevato (minimo 80%)
  if (sNorm.includes(cNorm) || cNorm.includes(sNorm)) {
    const minLen = Math.min(sNorm.length, cNorm.length);
    const maxLen = Math.max(sNorm.length, cNorm.length);
    if (minLen / maxLen >= 0.8) {
      return true;
    }
  }

  // 3. Match parole significative
  const sWords = getSignificantWords(sClean);
  const cWords = getSignificantWords(cClean);

  if (sWords.length === 0 || cWords.length === 0) {
    return sNorm === cNorm;
  }

  // Se la ricerca ha 1 sola parola, DEVE coincidere col titolo base (non può essere un titolo diverso)
  if (sWords.length === 1) {
    return sNorm === cNorm;
  }

  // Se la ricerca ha 2 o più parole significative, almeno il 75% deve essere presente
  const common = sWords.filter(w => cWords.includes(w));
  const ratio = common.length / sWords.length;
  const candidateRatio = common.length / cWords.length;

  return ratio >= 0.75 && candidateRatio >= 0.5;
}

/**
 * Esegue una ricerca JSONP su Deezer: immune a qualsiasi blocco CORS o rate-limit Akamai.
 * Filtra rigorosamente i risultati cercando corrispondenza su titolo e artista per non introdurre brani estranei.
 */
function fetchDeezerTrack(query, searchedTitle = '', searchedArtist = '', timeoutMs = 4500) {
  return new Promise((resolve) => {
    const cbName = 'dz_track_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const script = document.createElement('script');
    let finished = false;

    const cleanup = () => {
      if (finished) return;
      finished = true;
      if (window[cbName]) delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    };

    const timer = setTimeout(() => {
      cleanup();
      resolve(null);
    }, timeoutMs);

    window[cbName] = (data) => {
      cleanup();
      clearTimeout(timer);
      if (data && data.data && data.data.length > 0) {
        let item = null;
        if (searchedTitle) {
          item = data.data.find(d => 
            d.preview &&
            isTitleMatchGlobal(searchedTitle, d.title) &&
            (!searchedArtist || isArtistMatchGlobal(searchedArtist, d.artist?.name))
          );
        }
        
        // Se non era specificato un titolo da verificare, prendi il primo con preview
        if (!item && !searchedTitle) {
          item = data.data.find(d => d.preview);
        }

        if (item && item.preview) {
          resolve({
            title: item.title,
            artist: (item.artist && item.artist.name) || '',
            previewUrl: item.preview,
            artworkUrl: (item.album && (item.album.cover_big || item.album.cover_medium)) || (item.artist && item.artist.picture_big) || '',
            year: item.release_date ? String(new Date(item.release_date).getFullYear()) : ''
          });
          return;
        }
      }
      resolve(null);
    };

    script.onerror = () => {
      cleanup();
      clearTimeout(timer);
      resolve(null);
    };

    script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&output=jsonp&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

/**
 * Esegue una ricerca multipla JSONP su Deezer per l'autocomplete in tempo reale.
 */
function fetchDeezerSearchList(query, limit = 15, timeoutMs = 3500) {
  return new Promise((resolve) => {
    const cbName = 'dz_search_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const script = document.createElement('script');
    let finished = false;

    const cleanup = () => {
      if (finished) return;
      finished = true;
      if (window[cbName]) delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    };

    const timer = setTimeout(() => {
      cleanup();
      resolve([]);
    }, timeoutMs);

    window[cbName] = (data) => {
      cleanup();
      clearTimeout(timer);
      if (data && data.data && data.data.length > 0) {
        const items = data.data.slice(0, limit).map(item => ({
          id: `dz_${item.id}`,
          title: item.title,
          artist: item.artist ? item.artist.name : '',
          artworkUrl: (item.album && (item.album.cover_medium || item.album.cover_small)) || '',
          year: item.release_date ? String(new Date(item.release_date).getFullYear()) : '',
          previewUrl: item.preview || null,
          isOnline: true
        }));
        resolve(items);
      } else {
        resolve([]);
      }
    };

    script.onerror = () => {
      cleanup();
      clearTimeout(timer);
      resolve([]);
    };

    script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=${limit}&output=jsonp&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

class HybridAudioEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audioTimeout = null;
    this.progressInterval = null;
    this.isPlaying = false;
    this.isFullPlaying = false;
    this.currentPreviewUrl = null;
    this.cache = new Map(); // songId -> { previewUrl, artworkUrl, releaseYear, ... }
    
    // Gestione eventi nativi audio
    this.audio.addEventListener('ended', () => this.handleAudioEnded());
    this.audio.addEventListener('error', (e) => this.handleAudioError(e));
  }

  /**
   * Pre-carica il flusso audio nativo dell'anteprima per evitare qualsiasi latenza di buffering.
   */
  prepareTrack(previewUrl) {
    if (!previewUrl) return;
    if (this.currentPreviewUrl !== previewUrl) {
      this.stopPlayback();
      this.currentPreviewUrl = previewUrl;
      this.audio.src = previewUrl;
      this.audio.preload = 'auto';
      try {
        this.audio.load();
      } catch (e) {}
    }
  }

  /**
   * Anteprima audio: Apple Music/iTunes è la fonte principale.
   * Deezer resta solo come riserva se Apple non trova il brano o non risponde.
   * Un fallimento non viene messo in cache: al prossimo tentativo si riprova.
   */
  async fetchTrackDetails(track, forceRetry = false) {
    if (!track) return null;
    if (track.previewUrl) return track;
    if (!forceRetry && this.cache.has(track.id)) {
      const cached = this.cache.get(track.id);
      if (cached && cached.previewUrl) return cached;
    }
    if (forceRetry) this.cache.delete(track.id);

    const cleanArtist = (track.artist || '').split(/[,&/]/)[0].replace(/\s*ft\.?.*$/i, '').replace(/\s*feat\.?.*$/i, '').trim();
    const cleanTitle = (track.title || '').replace(/\s*-\s*Rmx/i, '').replace(/\s*\(feat\..*?\)/i, '').replace(/\s*\[.*?\]/i, '').trim();
    const searchQueries = [];
    if (track.artist) {
      searchQueries.push(`${track.artist} ${track.title}`);
      if (cleanArtist && (cleanArtist !== track.artist || cleanTitle !== track.title)) {
        searchQueries.push(`${cleanArtist} ${cleanTitle}`);
      }
    } else {
      searchQueries.push(track.title);
    }

    const fallbackArtwork = track.artworkUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80';

    // 1. Apple Music / iTunes
    for (const q of searchQueries) {
      if (!q.trim()) continue;
      try {
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=5&country=IT`;
        const ctrl = new AbortController();
        const timeout = setTimeout(() => ctrl.abort(), 3500);
        const response = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timeout);
        if (!response.ok) continue;
        const data = await response.json();
        const item = (data.results || []).find(x =>
          x.previewUrl &&
          isTitleMatchGlobal(track.title, x.trackName) &&
          isArtistMatchGlobal(track.artist, x.artistName)
        );
        if (item) {
          const details = {
            id: track.id,
            previewUrl: item.previewUrl,
            artworkUrl: (item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '600x600bb') : item.artworkUrl100) || fallbackArtwork,
            year: item.releaseDate ? String(new Date(item.releaseDate).getFullYear()) : (track.year || ''),
            title: track.title,
            artist: track.artist,
            source: 'apple'
          };
          this.cache.set(track.id, details);
          return details;
        }
      } catch (e) {}
    }

    // 2. Deezer, solo riserva
    for (const q of searchQueries) {
      if (!q.trim()) continue;
      try {
        const dz = await fetchDeezerTrack(q, track.title, track.artist);
        if (dz && dz.previewUrl && isTitleMatchGlobal(track.title, dz.title) && isArtistMatchGlobal(track.artist, dz.artist)) {
          const details = {
            id: track.id,
            previewUrl: dz.previewUrl,
            artworkUrl: dz.artworkUrl || fallbackArtwork,
            year: dz.year || track.year || '',
            title: track.title,
            artist: track.artist,
            source: 'deezer'
          };
          this.cache.set(track.id, details);
          return details;
        }
      } catch (e) {}
    }

    return {
      id: track.id,
      previewUrl: null,
      artworkUrl: fallbackArtwork,
      year: track.year || '',
      title: track.title,
      artist: track.artist,
      source: null
    };
  }

  /**
   * Riproduce l'anteprima per l'esatta durata dello step corrente (es. 0.5s, 1.5s, ...)
   * Il conteggio inizia ESCLUSIVAMENTE quando l'audio comincia a suonare realmente nei diffusori ('playing'),
   * garantendo che l'utente ascolti l'intero frammento fin dal primo tap senza tagli anticipati da buffer.
   */
  async playStepClip(previewUrl, durationSeconds, onProgressUpdate, onFinish) {
    this.stopPlayback();

    if (!previewUrl) {
      if (onFinish) onFinish();
      return;
    }

    try {
      this.isPlaying = true;
      this.prepareTrack(previewUrl);

      try {
        this.audio.currentTime = 0;
      } catch (e) {}

      let clipFinished = false;
      let initialAudioTime = null;
      let startWallTime = null;

      const stopAndClean = () => {
        if (clipFinished) return;
        clipFinished = true;
        this.stopPlayback();
        try {
          this.audio.currentTime = 0;
        } catch (e) {}
        if (onProgressUpdate) onProgressUpdate(0);
        if (onFinish) onFinish();
      };

      // Controllo ad alta frequenza (20ms) basato su audio effettivo in uscita
      this.progressInterval = setInterval(() => {
        if (!this.isPlaying || clipFinished) {
          clearInterval(this.progressInterval);
          return;
        }

        const curTime = this.audio.currentTime;

        // Finché l'audio non inizia a far scorrere currentTime, siamo ancora in fase di buffer
        if (curTime > 0.005) {
          if (initialAudioTime === null) {
            initialAudioTime = curTime;
            startWallTime = performance.now();
          }

          const playedAudio = curTime - initialAudioTime;
          const playedWall = startWallTime ? (performance.now() - startWallTime) / 1000 : 0;
          const effectivePlayed = Math.max(playedAudio, playedWall);
          const progress = Math.min(effectivePlayed / durationSeconds, 1);

          if (onProgressUpdate) onProgressUpdate(progress);

          if (effectivePlayed >= durationSeconds) {
            stopAndClean();
          }
        }
      }, 20);

      // Timeout di sicurezza per evitare blocchi se la rete stalla
      this.audioTimeout = setTimeout(() => {
        stopAndClean();
      }, Math.max(durationSeconds * 1000 + 4000, 7000));

      // Avvia riproduzione nativa richiesta dal gesto utente
      const p = this.audio.play();
      if (p !== undefined) {
        await p;
      }

    } catch (err) {
      console.error("Playback error:", err);
      this.stopPlayback();
      if (onFinish) onFinish();
    }
  }

  /**
   * Riproduce il brano per intero (30 secondi di preview) nella schermata di rivelazione
   */
  async toggleFullPlayback(previewUrl, onStateChange) {
    if (this.isFullPlaying) {
      this.stopPlayback();
      this.isFullPlaying = false;
      if (onStateChange) onStateChange(false);
      return;
    }

    if (!previewUrl) return;

    try {
      this.stopPlayback();
      this.prepareTrack(previewUrl);
      try {
        this.audio.currentTime = 0;
      } catch (e) {}
      this.isFullPlaying = true;
      await this.audio.play();
      if (onStateChange) onStateChange(true);

      this.audio.onended = () => {
        this.isFullPlaying = false;
        if (onStateChange) onStateChange(false);
      };
    } catch (e) {
      this.isFullPlaying = false;
      if (onStateChange) onStateChange(false);
    }
  }

  stopPlayback() {
    if (this.audioTimeout) {
      clearTimeout(this.audioTimeout);
      this.audioTimeout = null;
    }
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
    if (this.audio) {
      try {
        this.audio.pause();
      } catch (e) {}
    }
    this.isPlaying = false;
  }

  handleAudioEnded() {
    this.stopPlayback();
  }

  handleAudioError(e) {
    console.warn("Audio element error:", e);
    this.stopPlayback();
  }
}

// ============================================================================
// 4. STATO DELL'APPLICAZIONE (GAME CONTROLLER)
// ============================================================================
class SpotiGuessApp {
  constructor() {
    this.audioEngine = new HybridAudioEngine();

    // Stato di gioco
    this.gameMode = 'solo'; // 'solo' | 'duo'
    this.duoType = 'local'; // 'local' | 'async' | 'online' (realtime in arrivo)
    this.difficulty = 'normal'; // 'easy' | 'normal' | 'hard'
    this.gameKind = 'standard'; // 'standard' | 'daily' | 'artist' | 'challenge'
    this.pendingChallenge = null; // sfida asincrona ricevuta via link ?sfida=ID
    this.activeChallenge = null; // sfida asincrona in corso / appena giocata
    this.creatingAsyncChallenge = false;
    this.dailyDateKey = null;
    this.dailyScored = false;
    this.selectedArtist = null;
    this.selectedCategory = CATEGORIES_DATA[0];
    this.reservePool = [];
    this.playerNames = { a: 'Giocatore A', b: 'Giocatore B' };
    this.streaks = { solo: 0, a: 0, b: 0 };
    this.tiebreakExtensions = 0;
    this.resultRecorded = false;
    this.currentChoices = [];
    this.leaderboardTab = 'personal';
    this.profile = this.loadJSON(STORAGE_KEYS.profile, { name: '' });
    this.stats = this.loadJSON(STORAGE_KEYS.stats, null) || this.emptyStats();
    this.leaderboard = this.loadJSON(STORAGE_KEYS.leaderboard, { personal: [], daily: [], duoMatches: [] });
    this.dailyResults = this.loadJSON(STORAGE_KEYS.dailyResults, {});
    this.playedTrackKeys = this.loadJSON(STORAGE_KEYS.playedTracks, []);
    // Struttura pronta per la gara online: stesso turno, chi scrive prima.
    this.onlineSession = new Core.OnlineRaceSession({ totalRounds: TOTAL_SONGS_PER_GAME });
    this.playlist = [];
    this.totalSongsInGame = TOTAL_SONGS_PER_GAME;
    this.currentSongIndex = 0;
    this.currentAttempt = 1;
    this.currentSongData = null; // Dati arricchiti da iTunes (previewUrl, cover, year...)
    this.selectedGuess = null; // Traccia selezionata dal dropdown autocomplete

    // Punteggi e statistiche
    this.soloScore = 0;
    this.history = []; // Statistiche per le 10 canzoni

    // Statistiche 1 vs 1 (5 canzoni Giocatore A, 5 canzoni Giocatore B)
    this.duoState = {
      scoreA: 0,
      scoreB: 0,
      historyA: [],
      historyB: []
    };

    // Cache di tutte le canzoni note per l'autocomplete globale
    this.allKnownTracks = Core.uniqueTracks([...this.buildAllTracksList(), ...Object.values(window.ARTIST_CATALOG || {}).flat()]);
    this.dailyPool = [...this.allKnownTracks]; // immutabile: daily identica per tutti

    // Proprietà per la ricerca online in tempo reale (iTunes API)
    this.searchDebounceTimer = null;
    this.searchAbortController = null;
    this.itunesSearchCache = new Map();

    // Playlist personalizzate salvate dall'utente in localStorage
    this.customPlaylists = this.loadCustomPlaylists();

    this.initDOM();
    this.attachEvents();
    this.renderArtistChips();
    this.renderCategories();
    this.refreshDailyCard();
    this.renderProfile();
    this.maybeAskFirstName();
    this.renderLeaderboard();
    this.registerServiceWorker();
    if (window.SGBackend) window.SGBackend.ready();
    this.checkChallengeInvite();
  }

  buildAllTracksList() {
    const list = [];
    const seen = new Set();
    CATEGORIES_DATA.forEach(cat => {
      cat.tracks.forEach(tr => {
        const key = `${tr.title.toLowerCase()} - ${tr.artist.toLowerCase()}`;
        if (!seen.has(key)) {
          seen.add(key);
          list.push(tr);
        }
      });
    });
    return list;
  }

  // ==========================================================================
  // DOM ELEMENTS BINDING
  // ==========================================================================
  initDOM() {
    this.dom = {
      app: document.getElementById('app'),
      // Screens
      screens: {
        selection: document.getElementById('screen-selection'),
        game: document.getElementById('screen-game'),
        reveal: document.getElementById('screen-reveal'),
        results: document.getElementById('screen-results'),
        leaderboard: document.getElementById('screen-leaderboard'),
        profile: document.getElementById('screen-profile')
      },
      // Screen 1: Selection
      modeSoloBtn: document.getElementById('mode-solo-btn'),
      modeDuoBtn: document.getElementById('mode-duo-btn'),
      modeCaptionText: document.getElementById('mode-caption-text'),
      categoriesContainer: document.getElementById('categories-container'),
      categoryCountBadge: document.getElementById('category-badge-count'),
      spotifyUrlInput: document.getElementById('spotify-url-input'),
      btnLoadSpotify: document.getElementById('btn-load-spotify'),
      btnOpenCustomBuilder: document.getElementById('btn-open-custom-builder'),
      spotifyStatusMsg: document.getElementById('spotify-status-msg'),
      btnStartGame: document.getElementById('btn-start-game'),
      btnStartLabel: document.getElementById('btn-start-label'),
      duoTypePanel: document.getElementById('duo-type-panel'),
      duoLocalBtn: document.getElementById('duo-local-btn'),
      duoOnlineBtn: document.getElementById('duo-online-btn'),
      duoAsyncBtn: document.getElementById('duo-async-btn'),
      duoAsyncSetup: document.getElementById('duo-async-setup'),
      challengeInviteCard: document.getElementById('challenge-invite-card'),
      challengeInviteTitle: document.getElementById('challenge-invite-title'),
      challengeInviteText: document.getElementById('challenge-invite-text'),
      btnChallengeAccept: document.getElementById('btn-challenge-accept'),
      btnChallengeIgnore: document.getElementById('btn-challenge-ignore'),
      duoLocalSetup: document.getElementById('duo-local-setup'),
      duoOnlineSetup: document.getElementById('duo-online-setup'),
      playerANameInput: document.getElementById('player-a-name-input'),
      playerBNameInput: document.getElementById('player-b-name-input'),
      onlineRoomCodeInput: document.getElementById('online-room-code-input'),
      btnOnlineCreate: document.getElementById('btn-online-create'),
      btnOnlineJoin: document.getElementById('btn-online-join'),
      onlineStatusText: document.getElementById('online-status-text'),
      dailyTitle: document.getElementById('daily-title'),
      dailySubtitle: document.getElementById('daily-subtitle'),
      btnDailyGame: document.getElementById('btn-daily-game'),
      btnDailyShareHome: document.getElementById('btn-daily-share-home'),
      difficultyDescription: document.getElementById('difficulty-description'),
      artistChips: document.getElementById('artist-chips'),
      bottomNav: document.getElementById('bottom-nav'),
      leaderboardBody: document.getElementById('leaderboard-body'),
      profileAvatar: document.getElementById('profile-avatar'),
      profileNameInput: document.getElementById('profile-name-input'),
      modalFirstName: document.getElementById('modal-first-name'),
      firstNameInput: document.getElementById('first-name-input'),
      btnFirstNameSave: document.getElementById('btn-first-name-save'),
      btnFirstNameSkip: document.getElementById('btn-first-name-skip'),
      profileStatsGrid: document.getElementById('profile-stats-grid'),
      profileStrongestArtist: document.getElementById('profile-strongest-artist'),
      btnResetPlayedHistory: document.getElementById('btn-reset-played-history'),
      btnResetStats: document.getElementById('btn-reset-stats'),

      // Modal Custom Playlist Builder
      modalCustomPlaylist: document.getElementById('modal-custom-playlist'),
      modalCustomBackdrop: document.getElementById('modal-custom-backdrop'),
      customModalHeading: document.getElementById('custom-modal-heading'),
      customModalSub: document.getElementById('custom-modal-sub'),
      customPlaylistNameInput: document.getElementById('custom-playlist-name-input'),
      customPlaylistTracksArea: document.getElementById('custom-playlist-tracks-area'),
      customTracksCounterHint: document.getElementById('custom-tracks-counter-hint'),
      btnCancelCustomModal: document.getElementById('btn-cancel-custom-modal'),
      btnSaveCustomPlaylist: document.getElementById('btn-save-custom-playlist'),
      btnSaveCustomLabel: document.getElementById('btn-save-custom-label'),

      // Screen 2: Game
      btnBackHome: document.getElementById('btn-back-to-home'),
      gameCategoryTitle: document.getElementById('game-category-title'),
      gameSongCounter: document.getElementById('game-song-counter'),
      scoreValText: document.getElementById('score-val-text'),
      turnBanner: document.getElementById('turn-banner'),
      turnBannerText: document.getElementById('turn-banner-text'),
      mysteryCardElem: document.getElementById('mystery-card-elem'),
      cardGenrePill: document.getElementById('card-genre-pill'),
      cardYearPill: document.getElementById('card-year-pill'),
      cardAttemptTitle: document.getElementById('card-attempt-title'),
      mysterySongTitle: document.getElementById('mystery-song-title'),
      mysteryArtistName: document.getElementById('mystery-artist-name'),
      attemptsTrackers: document.getElementById('attempts-trackers'),
      btnPlayAudio: document.getElementById('btn-play-audio'),
      iconPlayState: document.getElementById('icon-play-state'),
      iconPauseState: document.getElementById('icon-pause-state'),
      playCircleProgress: document.getElementById('play-circle-progress'),
      playTimeSecondsTag: document.getElementById('play-time-seconds-tag'),
      playFeedbackStatus: document.getElementById('play-feedback-status'),
      guessInputSection: document.getElementById('guess-input-section'),
      multipleChoiceBox: document.getElementById('multiple-choice-box'),
      guessSearchInput: document.getElementById('guess-search-input'),
      btnClearSearch: document.getElementById('btn-clear-search'),
      autocompleteDropdown: document.getElementById('autocomplete-dropdown'),
      btnSkipAttempt: document.getElementById('btn-skip-attempt'),
      btnSkipEasy: document.getElementById('btn-skip-easy'),
      easySkipRow: document.getElementById('easy-skip-row'),
      btnSubmitGuess: document.getElementById('btn-submit-guess'),

      // Screen 3: Reveal
      btnBackFromReveal: document.getElementById('btn-back-from-reveal'),
      revealCategoryTitle: document.getElementById('reveal-category-title'),
      revealStatusBanner: document.getElementById('reveal-status-banner'),
      revealIconCircle: document.getElementById('reveal-icon-circle'),
      revealHeadline: document.getElementById('reveal-headline'),
      revealSubtitle: document.getElementById('reveal-subtitle'),
      revealAlbumArt: document.getElementById('reveal-album-art'),
      btnReplayFull: document.getElementById('btn-replay-full'),
      revealTrackName: document.getElementById('reveal-track-name'),
      revealTrackArtist: document.getElementById('reveal-track-artist'),
      revealTrackYear: document.getElementById('reveal-track-year'),
      revealStatAttempts: document.getElementById('reveal-stat-attempts'),
      revealStatTime: document.getElementById('reveal-stat-time'),
      revealStatPoints: document.getElementById('reveal-stat-points'),
      revealDuoScores: document.getElementById('reveal-duo-scores'),
      duoRevealPtsA: document.getElementById('duo-reveal-pts-a'),
      duoRevealPtsB: document.getElementById('duo-reveal-pts-b'),
      duoRevealNameA: document.getElementById('duo-reveal-name-a'),
      duoRevealNameB: document.getElementById('duo-reveal-name-b'),
      btnNextSong: document.getElementById('btn-next-song'),
      btnNextLabel: document.getElementById('btn-next-label'),

      // Screen 4: Results
      resultsSoloView: document.getElementById('results-solo-view'),
      finalSoloScore: document.getElementById('final-solo-score'),
      finalGuessedCount: document.getElementById('final-guessed-count'),
      finalAccuracyPct: document.getElementById('final-accuracy-pct'),
      finalAvgTime: document.getElementById('final-avg-time'),
      resultsDuoView: document.getElementById('results-duo-view'),
      winnerAnnouncementBox: document.getElementById('winner-announcement-box'),
      winnerName: document.getElementById('winner-name'),
      winnerDetail: document.getElementById('winner-detail'),
      cardPlayerAFinal: document.getElementById('card-player-a-final'),
      cardPlayerBFinal: document.getElementById('card-player-b-final'),
      finalNamePlayerA: document.getElementById('final-name-player-a'),
      finalNamePlayerB: document.getElementById('final-name-player-b'),
      recapBoxTitle: document.getElementById('recap-box-title'),
      btnReplayLabel: document.getElementById('btn-replay-label'),
      btnShareResult: document.getElementById('btn-share-result'),
      scoreHeroMax: document.getElementById('score-hero-max'),
      btnChallengeFriend: document.getElementById('btn-challenge-friend'),
      btnChallengeRematch: document.getElementById('btn-challenge-rematch'),
      challengeResultBox: document.getElementById('challenge-result-box'),
      finalPtsPlayerA: document.getElementById('final-pts-player-a'),
      finalGuessedPlayerA: document.getElementById('final-guessed-player-a'),
      finalPtsPlayerB: document.getElementById('final-pts-player-b'),
      finalGuessedPlayerB: document.getElementById('final-guessed-player-b'),
      recapSongsList: document.getElementById('recap-songs-list'),
      btnReplaySame: document.getElementById('btn-replay-same'),
      btnChangeCategory: document.getElementById('btn-change-category'),

      // Pass & Play Modal
      modalPassPlay: document.getElementById('modal-pass-play'),
      modalNextPlayerName: document.getElementById('modal-next-player-name'),
      btnPassReady: document.getElementById('btn-pass-ready')
    };
  }

  // ==========================================================================
  // EVENT LISTENERS
  // ==========================================================================
  attachEvents() {
    // Blocco zoom iOS: niente pinch né doppio tap, come un'app nativa.
    document.addEventListener('gesturestart', e => e.preventDefault());
    document.addEventListener('dblclick', e => e.preventDefault());
    // Switch Modalità (Singolo vs 1 vs 1)
    this.dom.modeSoloBtn.addEventListener('click', () => this.setGameMode('solo'));
    this.dom.modeDuoBtn.addEventListener('click', () => this.setGameMode('duo'));
    this.dom.duoLocalBtn.addEventListener('click', () => this.setDuoType('local'));
    this.dom.duoOnlineBtn.addEventListener('click', () => this.setDuoType('online'));
    if (this.dom.duoAsyncBtn) this.dom.duoAsyncBtn.addEventListener('click', () => this.setDuoType('async'));
    if (this.dom.btnChallengeAccept) this.dom.btnChallengeAccept.addEventListener('click', () => this.acceptChallengeInvite());
    if (this.dom.btnChallengeIgnore) this.dom.btnChallengeIgnore.addEventListener('click', () => this.ignoreChallengeInvite());
    if (this.dom.btnChallengeFriend) this.dom.btnChallengeFriend.addEventListener('click', () => this.createAsyncChallengeFromResult());
    if (this.dom.btnChallengeRematch) this.dom.btnChallengeRematch.addEventListener('click', () => this.startChallengeRematch());
    this.dom.btnOnlineCreate.addEventListener('click', () => this.handleOnlineNotReady('create'));
    this.dom.btnOnlineJoin.addEventListener('click', () => this.handleOnlineNotReady('join'));
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setDifficulty(btn.dataset.difficulty));
    });
    this.dom.btnDailyGame.addEventListener('click', () => this.startDailyGame());
    this.dom.btnDailyShareHome.addEventListener('click', () => this.shareDailyResult());
    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.navigateTo(btn.dataset.navScreen));
    });
    document.querySelectorAll('.leaderboard-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.leaderboardTab = btn.dataset.leaderboardTab;
        document.querySelectorAll('.leaderboard-tab').forEach(b => b.classList.toggle('active', b === btn));
        this.renderLeaderboard();
      });
    });
    this.dom.profileNameInput.addEventListener('input', () => {
      this.profile.name = this.dom.profileNameInput.value.trim();
      this.saveJSON(STORAGE_KEYS.profile, this.profile);
      if (window.SGBackend) window.SGBackend.ready();
      this.renderProfileAvatar();
    });
    this.dom.btnResetPlayedHistory.addEventListener('click', () => {
      if (!confirm('Azzero l’elenco dei brani già usciti? Potranno ricapitare subito.')) return;
      this.playedTrackKeys = [];
      this.saveJSON(STORAGE_KEYS.playedTracks, this.playedTrackKeys);
      alert('Fatto: i brani possono ricapitare.');
    });
    this.dom.btnResetStats.addEventListener('click', () => {
      if (!confirm('Azzero statistiche, record e classifiche locali? Non si può annullare.')) return;
      this.stats = this.emptyStats();
      this.leaderboard = { personal: [], daily: [], duoMatches: [] };
      this.dailyResults = {};
      this.saveJSON(STORAGE_KEYS.stats, this.stats);
      this.saveJSON(STORAGE_KEYS.leaderboard, this.leaderboard);
      this.saveJSON(STORAGE_KEYS.dailyResults, this.dailyResults);
      this.refreshDailyCard();
      this.renderProfile();
      this.renderLeaderboard();
    });
    if (this.dom.btnShareResult) {
      this.dom.btnShareResult.addEventListener('click', () => this.shareCurrentResult());
    }

    // Carica Spotify Link
    this.dom.btnLoadSpotify.addEventListener('click', () => this.handleSpotifyLinkLoad());
    this.dom.spotifyUrlInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSpotifyLinkLoad();
    });

    // Apri modale composizione playlist personalizzata
    if (this.dom.btnOpenCustomBuilder) {
      this.dom.btnOpenCustomBuilder.addEventListener('click', () => this.openCustomPlaylistModal());
    }
    if (this.dom.btnCancelCustomModal) {
      this.dom.btnCancelCustomModal.addEventListener('click', () => this.closeCustomPlaylistModal());
    }
    if (this.dom.modalCustomBackdrop) {
      this.dom.modalCustomBackdrop.addEventListener('click', () => this.closeCustomPlaylistModal());
    }
    if (this.dom.btnSaveCustomPlaylist) {
      this.dom.btnSaveCustomPlaylist.addEventListener('click', () => this.handleSaveCustomPlaylist());
    }
    if (this.dom.customPlaylistTracksArea) {
      this.dom.customPlaylistTracksArea.addEventListener('input', () => this.updateCustomTracksCounter());
    }

    // Avvia Partita
    this.dom.btnStartGame.addEventListener('click', () => this.startNewGame());

    // Torna alla Home da Game
    this.dom.btnBackHome.addEventListener('click', (e) => {
      e.preventDefault();
      this.returnToHome();
    });

    // Torna alla Home da Reveal
    if (this.dom.btnBackFromReveal) {
      this.dom.btnBackFromReveal.addEventListener('click', (e) => {
        e.preventDefault();
        this.returnToHome();
      });
    }

    // Tap sul pulsante Play Audio
    this.dom.btnPlayAudio.addEventListener('click', () => this.handlePlayAudioTap());

    // Autocomplete Input
    this.dom.guessSearchInput.addEventListener('input', (e) => this.handleSearchInput(e.target.value));
    this.dom.guessSearchInput.addEventListener('focus', (e) => this.handleSearchInput(e.target.value));
    this.dom.guessSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.handleSubmitGuess();
      }
    });
    this.dom.btnClearSearch.addEventListener('click', () => this.clearSearchInput());

    // Chiudi dropdown se si clicca fuori
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.autocomplete-wrapper')) {
        this.dom.autocompleteDropdown.classList.add('hidden');
      }
    });

    // Salta Tentativo
    this.dom.btnSkipAttempt.addEventListener('click', () => this.handleSkipAttempt());
    if (this.dom.btnSkipEasy) this.dom.btnSkipEasy.addEventListener('click', () => this.handleSkipAttempt());

    // Invia Risposta
    this.dom.btnSubmitGuess.addEventListener('click', () => this.handleSubmitGuess());

    // Riascolta Brano Completo (Schermata Reveal)
    this.dom.btnReplayFull.addEventListener('click', () => this.handleReplayFullTap());

    // Prossima Canzone
    this.dom.btnNextSong.addEventListener('click', () => this.handleNextSongTap());

    // Modal Pass & Play: Pronto
    this.dom.btnPassReady.addEventListener('click', () => {
      this.dom.modalPassPlay.classList.add('hidden');
      this.showScreen('game');
      this.setupTurnUI();
      this.loadActiveSong();
    });

    // Rigioca
    this.dom.btnReplaySame.addEventListener('click', () => {
      if (this.gameKind === 'challenge') { this.startChallengeRematch(); return; }
      this.startNewGame();
    });
    this.dom.btnChangeCategory.addEventListener('click', () => { if (this.gameKind === 'daily' || this.gameKind === 'challenge') this.gameKind = 'standard'; this.activeChallenge = null; this.navigateTo('selection'); });
  }

  // ==========================================================================
  // SCREEN ROUTING & THEMES
  // ==========================================================================
  returnToHome() {
    this.audioEngine.stopPlayback();
    this.resetPlayProgressUI();
    this.clearSearchInput();
    this.showScreen('selection');
  }

  showScreen(screenKey) {
    Object.values(this.dom.screens).forEach(scr => scr && scr.classList.remove('active'));
    const target = this.dom.screens[screenKey];
    if (target) {
      target.classList.add('active');
      window.scrollTo(0, 0);
    }
    const mainScreens = ['selection', 'leaderboard', 'profile'];
    if (this.dom.bottomNav) {
      this.dom.bottomNav.classList.toggle('hidden', !mainScreens.includes(screenKey));
      document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        const active = btn.dataset.navScreen === screenKey;
        btn.classList.toggle('active', active);
        if (active) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
    }
  }

  navigateTo(screenKey) {
    this.audioEngine.stopPlayback();
    if (screenKey === 'leaderboard') this.renderLeaderboard();
    if (screenKey === 'profile') this.renderProfile();
    if (screenKey === 'selection') this.refreshDailyCard();
    this.showScreen(screenKey);
  }

  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!window.isSecureContext && location.hostname !== 'localhost') return;
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Nuova versione attiva: ricarica una sola volta per usarla subito.
      if (!hadController || reloading) return;
      reloading = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('sw.js').then(registration => {
      const checkForUpdate = () => registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
      });
      window.addEventListener('online', checkForUpdate);
    }).catch(() => {});
  }

  loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  emptyStats() {
    return {
      games: 0, songs: 0, guessed: 0, firstTry: 0, totalPoints: 0,
      bestScore: 0, dailyStreak: 0, bestDailyStreak: 0, lastDailyDate: null,
      artistStats: {}, categoryStats: {}
    };
  }

  todayKey() {
    // Data italiana: la sfida cambia a mezzanotte in Italia.
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  dateLabel(dateKey) {
    const [y, m, d] = String(dateKey).split('-');
    return `${d}/${m}/${y}`;
  }

  setDifficulty(difficulty) {
    if (!Core.DIFFICULTIES[difficulty]) return;
    this.difficulty = difficulty;
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
      const active = btn.dataset.difficulty === difficulty;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active);
    });
    this.dom.difficultyDescription.textContent = Core.DIFFICULTIES[difficulty].description;
  }

  currentSteps() {
    return stepsForDifficulty(this.gameKind === 'daily' ? 'normal' : this.difficulty);
  }

  setDuoType(type) {
    this.duoType = type;
    const cards = [
      ['local', this.dom.duoLocalBtn, this.dom.duoLocalSetup],
      ['async', this.dom.duoAsyncBtn, this.dom.duoAsyncSetup],
      ['online', this.dom.duoOnlineBtn, this.dom.duoOnlineSetup]
    ];
    cards.forEach(([key, btn, panel]) => {
      if (btn) {
        btn.classList.toggle('selected', type === key);
        btn.setAttribute('aria-checked', type === key);
      }
      if (panel) panel.classList.toggle('hidden', type !== key);
    });
    this.dom.modeCaptionText.textContent = type === 'local'
      ? '2 giocatori, stesso telefono, 10 canzoni a turni alterni'
      : type === 'async'
        ? 'Sfida asincrona: stesse canzoni, ognuno quando vuole'
        : '2 giocatori online, stesso turno: chi scrive prima vince il round';
    this.updateStartButtonLabel();
  }

  handleOnlineNotReady(action) {
    const code = this.dom.onlineRoomCodeInput.value.trim().toUpperCase();
    this.dom.onlineStatusText.textContent = action === 'join' && code
      ? `Codice ${code} salvato in mente: le stanze in tempo reale arrivano presto.`
      : 'Stanze in tempo reale in arrivo: intanto usa la sfida asincrona.';
  }

  renderArtistChips() {
    this.dom.artistChips.innerHTML = '';
    ARTIST_MODES.forEach(artist => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'artist-chip';
      btn.textContent = artist;
      btn.dataset.artist = artist;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.addEventListener('click', () => this.selectArtist(artist));
      this.dom.artistChips.appendChild(btn);
    });
  }

  selectArtist(artist) {
    this.selectedArtist = artist;
    this.gameKind = 'artist';
    this.selectedCategory = {
      id: `artist-${this.normalizeString(artist)}`,
      name: artist,
      icon: '🎤',
      description: `Solo brani di ${artist}`,
      artistOnly: artist,
      searchQueries: [artist],
      featuredArtists: [artist],
      tracks: this.allKnownTracks.filter(t => isArtistMatchGlobal(artist, t.artist))
    };
    document.querySelectorAll('.artist-chip').forEach(chip => {
      const active = chip.dataset.artist === artist;
      chip.classList.toggle('selected', active);
      chip.setAttribute('aria-checked', active);
    });
    document.querySelectorAll('.category-card-item').forEach(item => item.classList.remove('selected'));
    this.updateStartButtonLabel();
  }

  refreshDailyCard() {
    const today = this.todayKey();
    const result = this.dailyResults[today];
    this.dom.dailyTitle.textContent = `Le 10 canzoni del ${this.dateLabel(today)}`;
    if (result) {
      this.dom.dailySubtitle.textContent = `Fatta: ${result.score}/1000 punti, ${result.guessed}/10 indovinate. Serie: ${this.stats.dailyStreak || 0} giorni.`;
      this.dom.btnDailyGame.textContent = 'Rigioca (non conta)';
      this.dom.btnDailyShareHome.classList.remove('hidden');
    } else {
      this.dom.dailySubtitle.textContent = 'Stesse canzoni per tutti. Un tentativo che conta, poi puoi rigiocarla per allenarti.';
      this.dom.btnDailyGame.textContent = 'Gioca oggi';
      this.dom.btnDailyShareHome.classList.add('hidden');
    }
  }

  maybeAskFirstName() {
    if ((this.profile.name || '').trim()) return;
    if (localStorage.getItem('spotiguess_name_skipped_v1')) return;
    if (!this.dom.modalFirstName) return;
    this.dom.modalFirstName.classList.remove('hidden');
    const save = () => {
      const name = (this.dom.firstNameInput.value || '').trim().slice(0, 24);
      if (!name) { this.dom.firstNameInput.focus(); return; }
      this.profile.name = name;
      this.saveJSON(STORAGE_KEYS.profile, this.profile);
      this.dom.modalFirstName.classList.add('hidden');
      this.renderProfile();
      if (window.SGBackend) window.SGBackend.ready();
    };
    this.dom.btnFirstNameSave.addEventListener('click', save);
    this.dom.firstNameInput.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    this.dom.btnFirstNameSkip.addEventListener('click', () => {
      localStorage.setItem('spotiguess_name_skipped_v1', '1');
      this.dom.modalFirstName.classList.add('hidden');
    });
  }

  renderProfileAvatar() {
    const name = (this.profile.name || '').trim();
    this.dom.profileAvatar.textContent = name ? name[0].toUpperCase() : '🎵';
  }

  strongestArtist() {
    const entries = Object.entries(this.stats.artistStats || {})
      .map(([artist, value]) => ({ artist, ...value }))
      .filter(v => v.played >= 3)
      .sort((a, b) => (b.guessed / b.played) - (a.guessed / a.played) || b.guessed - a.guessed);
    return entries[0] || null;
  }

  renderProfile() {
    if (!this.dom.profileNameInput) return;
    if (document.activeElement !== this.dom.profileNameInput) {
      this.dom.profileNameInput.value = this.profile.name || '';
    }
    this.renderProfileAvatar();
    const accuracy = this.stats.songs ? Math.round((this.stats.guessed / this.stats.songs) * 100) : 0;
    const firstTryPct = this.stats.songs ? Math.round((this.stats.firstTry / this.stats.songs) * 100) : 0;
    const cards = [
      [this.stats.bestScore || 0, 'Record punti'],
      [this.stats.games || 0, 'Partite'],
      [`${accuracy}%`, 'Indovinate'],
      [`${firstTryPct}%`, 'Al primo tentativo'],
      [this.stats.dailyStreak || 0, 'Serie giornaliera'],
      [this.stats.bestDailyStreak || 0, 'Serie migliore']
    ];
    this.dom.profileStatsGrid.innerHTML = cards.map(([value, label]) =>
      `<div class="profile-stat"><strong>${this.escapeHTML(String(value))}</strong><span>${this.escapeHTML(label)}</span></div>`
    ).join('');
    const strongest = this.strongestArtist();
    this.dom.profileStrongestArtist.textContent = strongest
      ? `${strongest.artist}: ${strongest.guessed}/${strongest.played} indovinate (${Math.round((strongest.guessed / strongest.played) * 100)}%).`
      : 'Gioca qualche partita e te lo dico.';
  }

  leaderboardRow(rank, title, subtitle, score, isMe) {
    return `<div class="leaderboard-row${isMe ? ' is-me' : ''}">
      <div class="leaderboard-rank">${rank}</div>
      <div class="leaderboard-main"><strong>${this.escapeHTML(title)}</strong><span>${this.escapeHTML(subtitle)}</span></div>
      <div class="leaderboard-score">${this.escapeHTML(String(score))}</div>
    </div>`;
  }

  renderLeaderboard() {
    if (!this.dom.leaderboardBody) return;
    const tab = this.leaderboardTab;
    if (tab === 'online') {
      this.renderOnlineLeaderboard();
      return;
    }
    if (tab === 'daily') {
      const entries = Core.sortLeaderboard(this.leaderboard.daily || [], 20);
      this.dom.leaderboardBody.innerHTML = entries.length
        ? `<div class="leaderboard-list">${entries.map((e, i) => this.leaderboardRow(i + 1, `Sfida del ${this.dateLabel(e.dateKey)}`, `${e.guessed}/${e.total} indovinate · ${e.playerName}`, `${e.score} pt`)).join('')}</div>`
        : '<div class="empty-state"><strong>Nessuna sfida giornaliera ancora</strong>Gioca quella di oggi dalla Home e comparirà qui.</div>';
      return;
    }
    if (tab === 'duo') {
      const standings = Core.aggregateDuoStandings(this.leaderboard.duoMatches || []);
      this.dom.leaderboardBody.innerHTML = standings.length
        ? `<div class="leaderboard-list">${standings.map((e, i) => this.leaderboardRow(i + 1, e.name, `${e.wins} vittorie · ${e.draws} pareggi · ${e.played} partite · ${e.guessed} indovinate`, `${e.points} pt`)).join('')}</div>`
        : '<div class="empty-state"><strong>Nessuna sfida 1v1 locale ancora</strong>Gioca una partita a turni sullo stesso telefono e qui vedrai vittorie e punti.</div>';
      return;
    }
    const entries = Core.sortLeaderboard(this.leaderboard.personal || [], 20);
    this.dom.leaderboardBody.innerHTML = entries.length
      ? `<div class="leaderboard-list">${entries.map((e, i) => this.leaderboardRow(i + 1, `${e.score} punti · ${e.categoryName || e.categoryId}`, `${e.guessed}/${e.total} indovinate · ${Core.DIFFICULTIES[e.difficulty]?.label || e.difficulty} · ${new Date(e.createdAt).toLocaleDateString('it-IT')}`, `#${i + 1}`)).join('')}</div>`
      : '<div class="empty-state"><strong>Nessun record ancora</strong>Finisci una partita in singolo e la classifica personale parte da lì.</div>';
  }

  async renderOnlineLeaderboard() {
    const body = this.dom.leaderboardBody;
    if (!window.SGBackend) {
      body.innerHTML = '<div class="empty-state"><strong>Online non raggiungibile</strong>Controlla la connessione e riprova: le classifiche locali funzionano comunque.</div>';
      return;
    }
    body.innerHTML = '<div class="empty-state"><strong>Carico le classifiche online…</strong>Un attimo.</div>';
    const today = this.todayKey();
    const weekKey = window.SGBackend.weekKeyOf(today);
    const [global, weekly, daily] = await Promise.all([
      window.SGBackend.leaderboardGlobal(50),
      window.SGBackend.leaderboardWeekly(weekKey, 50),
      window.SGBackend.leaderboardDaily(today, 50)
    ]);
    if (this.leaderboardTab !== 'online') return;
    const myUid = window.SGBackend.uid();
    const section = (title, rows, emptyText) => `
      <div class="leaderboard-section-title">${title}</div>
      ${rows.length
        ? `<div class="leaderboard-list">${rows.map((e, i) => this.leaderboardRow(
            i + 1,
            e.playerName || 'Giocatore',
            `${e.guessed}/${e.total} indovinate · ${e.categoryName || ''}${e.mode === 'daily' ? ' · giornaliera' : ''}`,
            `${e.score} pt`,
            myUid && e.uid === myUid
          )).join('')}</div>`
        : `<div class="empty-state">${emptyText}</div>`}`;
    body.innerHTML =
      section('Globale', global, 'Ancora nessun risultato online: finisci una partita e sarai il primo.') +
      section('Settimanale', weekly, 'Nessun risultato questa settimana.') +
      section('Giornaliera di oggi', daily, 'Nessuno ha ancora giocato la sfida di oggi.');
  }

  // ===== Sfida asincrona =====
  challengeLink(id) {
    return `https://domcol05.github.io/SpotiGuess/?sfida=${encodeURIComponent(id)}`;
  }

  async checkChallengeInvite() {
    const id = new URLSearchParams(location.search).get('sfida');
    if (!id || !window.SGBackend || !this.dom.challengeInviteCard) return;
    const challenge = await window.SGBackend.getChallenge(id);
    if (!challenge) return;
    this.pendingChallenge = challenge;
    const diffLabel = Core.DIFFICULTIES[challenge.difficulty]?.label || challenge.difficulty;
    const mine = window.SGBackend.uid() && challenge.creatorUid === window.SGBackend.uid();
    const myEntry = mine ? null : await window.SGBackend.getMyChallengeEntry(id);
    this.dom.challengeInviteTitle.textContent = mine
      ? 'La tua sfida asincrona'
      : `${challenge.creatorName || 'Un amico'} ti ha sfidato!`;
    this.dom.challengeInviteText.textContent = mine
      ? `${challenge.categoryName} · ${diffLabel} · hai fatto ${challenge.creatorScore} punti. Manda il link agli amici: giocano le stesse canzoni quando vogliono.`
      : myEntry
        ? `Hai già giocato questa sfida: ${myEntry.score} punti contro ${challenge.creatorScore} di ${challenge.creatorName || 'chi ti ha sfidato'}. Il punteggio che conta è uno solo.`
        : `${challenge.categoryName} · ${diffLabel} · ${(challenge.songs || []).length} canzoni, le stesse sue. Punteggio da battere: ${challenge.creatorScore} punti. Giochi quando vuoi, chi fa più punti vince.`;
    this.dom.btnChallengeAccept.textContent = mine ? 'Condividi il link' : (myEntry ? 'Vedi il confronto' : 'Accetta sfida');
    this.dom.challengeInviteCard.classList.remove('hidden');
    this.dom.challengeInviteCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  ignoreChallengeInvite() {
    this.pendingChallenge = null;
    if (this.dom.challengeInviteCard) this.dom.challengeInviteCard.classList.add('hidden');
    history.replaceState(null, '', location.pathname);
  }

  async acceptChallengeInvite() {
    const challenge = this.pendingChallenge;
    if (!challenge) return;
    const myUid = window.SGBackend ? window.SGBackend.uid() : null;
    if (myUid && challenge.creatorUid === myUid) {
      this.shareChallengeInvite(challenge.id, challenge);
      return;
    }
    const myEntry = window.SGBackend ? await window.SGBackend.getMyChallengeEntry(challenge.id) : null;
    if (myEntry) {
      // Già giocata: mostra il confronto salvato, niente secondo tentativo che conta.
      this.activeChallenge = challenge;
      this.gameKind = 'challenge';
      this.gameMode = 'solo';
      this.soloScore = myEntry.score;
      this.history = (challenge.songs || []).map(song => ({
        song, guessed: false, attemptsUsed: 6, points: 0, timeUsed: '0s'
      }));
      this.totalSongsInGame = this.history.length;
      this.resultRecorded = true;
      this.showScreen('results');
      this.dom.resultsSoloView.classList.remove('hidden');
      this.dom.resultsDuoView.classList.add('hidden');
      this.dom.finalSoloScore.textContent = myEntry.score;
      this.dom.finalGuessedCount.textContent = `${myEntry.guessed}/${myEntry.total}`;
      this.dom.finalAccuracyPct.textContent = `${Math.round((myEntry.guessed / (myEntry.total || 1)) * 100)}%`;
      this.dom.finalAvgTime.textContent = '—';
      this.dom.recapBoxTitle.textContent = 'Sfida già giocata';
      this.dom.btnReplayLabel.textContent = 'Rivincita: nuove canzoni';
      this.dom.btnShareResult.classList.remove('hidden');
      this.dom.btnChallengeFriend.classList.add('hidden');
      this.dom.btnChallengeRematch.classList.remove('hidden');
      this.renderSongsRecapList();
      this.renderChallengeResultBox();
      return;
    }
    this.activeChallenge = challenge;
    this.gameKind = 'challenge';
    this.gameMode = 'solo';
    this.setGameMode('solo');
    this.setDifficulty(challenge.difficulty || 'normal');
    this.selectedArtist = null;
    this.selectedCategory = {
      id: `challenge-${challenge.id}`,
      name: challenge.categoryName || 'Sfida asincrona',
      icon: '⚔️',
      description: `Sfida di ${challenge.creatorName || 'un amico'}`,
      tracks: (challenge.songs || []).map((song, i) => ({
        id: `challenge_${challenge.id}_${i}`,
        title: song.title, artist: song.artist, year: song.year
      })),
      isChallenge: true
    };
    if (this.dom.challengeInviteCard) this.dom.challengeInviteCard.classList.add('hidden');
    await this.startNewGame({ challenge: true });
  }

  async createAsyncChallengeFromResult() {
    if (this.createdChallengeId) { this.shareChallengeInvite(this.createdChallengeId, { categoryName: this.selectedCategory.name, creatorScore: this.soloScore }); return; }
    if (!window.SGBackend) { alert('Backend non raggiungibile: controlla la connessione e riprova.'); return; }
    const btn = this.dom.btnChallengeFriend;
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Creo la sfida…';
    const guessed = this.history.filter(h => h.guessed).length;
    const id = await window.SGBackend.createChallenge({
      creatorName: this.profile.name || 'Giocatore',
      categoryId: this.selectedCategory.id,
      categoryName: this.selectedCategory.name,
      difficulty: this.difficulty,
      songs: this.history.map(h => ({ title: h.song.title, artist: h.song.artist, year: h.song.year })),
      creatorScore: this.soloScore,
      creatorGuessed: guessed
    });
    btn.disabled = false;
    if (!id) {
      btn.querySelector('span').textContent = 'Sfida un amico con queste canzoni';
      alert('Non sono riuscito a creare la sfida: controlla la connessione e riprova.');
      return;
    }
    this.createdChallengeId = id;
    btn.querySelector('span').textContent = 'Sfida creata: condividila ancora';
    this.shareChallengeInvite(id, {
      categoryName: this.selectedCategory.name,
      creatorScore: this.soloScore
    });
  }

  shareChallengeInvite(id, challenge) {
    const link = this.challengeLink(id);
    const text = `⚔️ Ti sfido a SpotiGuess! ${challenge.categoryName || ''}: ho fatto ${challenge.creatorScore} punti su 10 canzoni. Apri il link, gioca le stesse canzoni quando vuoi e prova a battermi: ${link}`;
    this.shareText(text);
  }

  async renderChallengeResultBox() {
    const box = this.dom.challengeResultBox;
    const challenge = this.activeChallenge;
    if (!box || !challenge) return;
    box.classList.remove('hidden');
    box.innerHTML = '<h4>⚔️ Sfida asincrona</h4><p>Carico il confronto…</p>';
    const entries = window.SGBackend ? await window.SGBackend.listChallengeEntries(challenge.id) : [];
    const myUid = window.SGBackend ? window.SGBackend.uid() : null;
    const rows = [
      { uid: challenge.creatorUid, playerName: challenge.creatorName || 'Creatore', score: challenge.creatorScore, guessed: challenge.creatorGuessed || 0, total: (challenge.songs || []).length, creator: true },
      ...entries
    ].sort((a, b) => (b.score - a.score) || ((b.guessed || 0) - (a.guessed || 0)));
    const myRow = rows.find(r => myUid && r.uid === myUid);
    const winner = rows[0];
    const headline = !myRow
      ? `In testa: ${winner.playerName} con ${winner.score} punti`
      : winner.uid === myUid && rows.length > 1
        ? '🏆 Hai vinto tu, per ora!'
        : winner.uid === myUid
          ? 'Sfida creata: in attesa degli amici'
          : `Per ora vince ${winner.playerName} con ${winner.score} punti`;
    box.innerHTML = `<h4>⚔️ ${this.escapeHTML(headline)}</h4>
      <p>${this.escapeHTML(challenge.categoryName || '')} · stesse canzoni per tutti, ognuno quando vuole.</p>
      <div class="leaderboard-list">${rows.map((e, i) => this.leaderboardRow(
        i + 1,
        `${e.playerName}${e.creator ? ' (creatore)' : ''}`,
        `${e.guessed}/${e.total} indovinate`,
        `${e.score} pt`,
        myUid && e.uid === myUid
      )).join('')}</div>`;
  }

  async startChallengeRematch() {
    const challenge = this.activeChallenge;
    // Rivincita: nuova partita stessa categoria/difficoltà, a fine partita
    // il tasto crea la nuova sfida con le nuove canzoni.
    this.activeChallenge = null;
    this.gameKind = 'standard';
    this.creatingAsyncChallenge = true;
    const original = CATEGORIES_DATA.find(c => c.name === (challenge && challenge.categoryName));
    if (original) this.selectCategory(original);
    this.gameMode = 'duo';
    this.setGameMode('duo');
    this.setDuoType('async');
    this.navigateTo('selection');
    await this.startNewGame();
  }

  setGameMode(mode) {
    this.gameMode = mode;
    const solo = mode === 'solo';
    this.dom.modeSoloBtn.classList.toggle('active', solo);
    this.dom.modeDuoBtn.classList.toggle('active', !solo);
    this.dom.duoTypePanel.classList.toggle('hidden', solo);
    if (solo) {
      this.dom.modeCaptionText.textContent = '10 canzoni per battere il tuo record personale';
      this.dom.turnBanner.classList.add('hidden');
      this.setTheme('player-a');
    } else {
      this.setDuoType(this.duoType || 'local');
    }
    this.updateStartButtonLabel();
  }

  setTheme(themeName) {
    this.dom.app.classList.remove('theme-player-a', 'theme-player-b');
    this.dom.app.classList.add(`theme-${themeName}`);
  }

  // ==========================================================================
  // SCHERMATA 1: SELEZIONE CATEGORIE & SPOTIFY LINK
  // ==========================================================================
  // ==========================================================================
  // GESTIONE PLAYLIST PERSONALIZZATE (LOCALSTORAGE & SPOTIFY)
  // ==========================================================================
  loadCustomPlaylists() {
    try {
      const saved = localStorage.getItem('spotiguess_custom_playlists');
      if (!saved) return [];
      const list = JSON.parse(saved);
      // Rimuovi playlist di test automatizzati o duplicate
      const filtered = list.filter(c => !c.name?.toLowerCase().includes('top 100 most streamed'));

      // Deduplica i brani all'interno di ciascuna playlist salvata
      filtered.forEach(pl => {
        if (pl.tracks && Array.isArray(pl.tracks)) {
          const seen = new Set();
          pl.tracks = pl.tracks.filter(t => {
            const key = this.normalizeString ? this.normalizeString(t.title) : t.title?.toLowerCase();
            if (!key || seen.has(key)) return false;
            seen.add(key);
            return true;
          });
          pl.description = `${pl.tracks.length} brani reali verificati`;
        }
      });

      localStorage.setItem('spotiguess_custom_playlists', JSON.stringify(filtered));
      return filtered;
    } catch (e) {
      return [];
    }
  }

  saveCustomPlaylists() {
    try {
      localStorage.setItem('spotiguess_custom_playlists', JSON.stringify(this.customPlaylists));
    } catch (e) {}
  }

  renderCategories() {
    this.dom.categoriesContainer.innerHTML = '';
    const allCategories = [...this.customPlaylists, ...CATEGORIES_DATA];
    this.dom.categoryCountBadge.textContent = `${allCategories.length} Generi`;

    allCategories.forEach((cat) => {
      const isSelected = this.selectedCategory.id === cat.id;
      const isCustom = Boolean(cat.isCustom);
      const card = document.createElement('div');
      card.className = `category-card-item ${isSelected ? 'selected' : ''}`;
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', isSelected);
      card.dataset.categoryId = cat.id;

      card.innerHTML = `
        <div class="category-icon-bubble">${cat.icon}</div>
        <div class="category-info-col">
          <div class="category-name-text">${this.escapeHTML(cat.name)}</div>
          <div class="category-sub-desc">${this.escapeHTML(cat.description)}</div>
        </div>
        ${isCustom ? `<button type="button" class="btn-delete-custom" title="Elimina questa playlist" aria-label="Elimina">✕</button>` : ''}
        <div class="category-check-circle">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      `;

      if (isCustom) {
        const delBtn = card.querySelector('.btn-delete-custom');
        if (delBtn) {
          delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteCustomPlaylist(cat.id);
          });
        }
      }

      card.addEventListener('click', () => {
        this.selectCategory(cat);
      });

      this.dom.categoriesContainer.appendChild(card);
    });

    this.updateStartButtonLabel();
  }

  deleteCustomPlaylist(id) {
    this.customPlaylists = this.customPlaylists.filter(c => c.id !== id);
    this.saveCustomPlaylists();
    if (this.selectedCategory.id === id) {
      this.selectedCategory = CATEGORIES_DATA[0];
    }
    this.renderCategories();
    this.showSpotifyStatus("Playlist personalizzata rimossa con successo.", "success");
  }

  selectCategory(category) {
    this.selectedCategory = category;
    this.selectedArtist = null;
    if (this.gameKind === 'artist') this.gameKind = 'standard';
    document.querySelectorAll('.artist-chip').forEach(chip => {
      chip.classList.remove('selected');
      chip.setAttribute('aria-checked', 'false');
    });
    
    // Rimuovi selezione card spotify se attiva
    const spotifyCard = document.querySelector('.spotify-card');
    if (spotifyCard) spotifyCard.classList.remove('active-selected');

    // Aggiorna classi UI
    document.querySelectorAll('.category-card-item').forEach(item => {
      const match = item.dataset.categoryId === category.id;
      item.classList.toggle('selected', match);
      item.setAttribute('aria-checked', match);
    });

    this.updateStartButtonLabel();
  }

  updateStartButtonLabel() {
    if (!this.dom.btnStartLabel) return;
    if (this.gameMode === 'duo' && this.duoType === 'online') {
      this.dom.btnStartLabel.textContent = 'Online in arrivo';
      return;
    }
    if (this.gameMode === 'duo' && this.duoType === 'async') {
      this.dom.btnStartLabel.textContent = `Gioca e crea sfida · ${this.selectedCategory.name}`;
      return;
    }
    const prefix = this.gameMode === 'duo' ? 'Sfida 1v1 · ' : 'Gioca ';
    this.dom.btnStartLabel.textContent = `${prefix}${this.selectedCategory.name}`;
  }

  openCustomPlaylistModal(suggestedTitle = '', prefilledTracks = '') {
    this.dom.customModalHeading.textContent = suggestedTitle ? `Playlist: ${suggestedTitle}` : "Crea Playlist Personalizzata";
    this.dom.customPlaylistNameInput.value = suggestedTitle || (this.dom.customPlaylistNameInput.value || "La Mia Playlist");
    if (prefilledTracks) {
      this.dom.customPlaylistTracksArea.value = prefilledTracks;
    }
    this.updateCustomTracksCounter();
    this.dom.modalCustomPlaylist.classList.remove('hidden');
  }

  closeCustomPlaylistModal() {
    this.dom.modalCustomPlaylist.classList.add('hidden');
  }

  updateCustomTracksCounter() {
    const text = this.dom.customPlaylistTracksArea.value;
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 2);
    this.dom.customTracksCounterHint.textContent = `${lines.length} brani inseriti (minimo consigliato: 5)`;
  }

  isArtistMatch(searchedArtist, candidateArtist) {
    return isArtistMatchGlobal(searchedArtist, candidateArtist);
  }

  isTitleMatch(searchedTitle, candidateTitle) {
    return isTitleMatchGlobal(searchedTitle, candidateTitle);
  }

  /**
   * Risolve una lista di brani (stringhe o oggetti {title, artist}) su Apple Music / iTunes API
   * per ottenere audio preview reali AAC/m4a, copertine HD e metadati verificati.
   */
  async resolveTracksWithAppleMusic(trackList, onProgress) {
    const resolvedTracks = [];
    const batchSize = 8;
    const total = trackList.length;

    for (let i = 0; i < total; i += batchSize) {
      const batch = trackList.slice(i, i + batchSize);
      const promises = batch.map(async (item) => {
        try {
          const rawTitle = typeof item === 'string' ? item.split('-')[0]?.trim() || item : item.title;
          const rawArtist = typeof item === 'string' ? item.split('-')[1]?.trim() || '' : item.artist;

          // Pulisci artista e titolo per massimizzare la percentuale di successo su Apple Music
          const primaryArtist = (rawArtist || '').split(/[,&/]/)[0].replace(/\s*ft\.?.*$/i, '').replace(/\s*feat\.?.*$/i, '').trim();
          const cleanTitle = (rawTitle || '').replace(/\s*-\s*Rmx/i, '').replace(/\s*\(feat\..*?\)/i, '').replace(/\s*\[.*?\]/i, '').trim();

          const queries = [];
          if (rawArtist) {
            queries.push(`${rawArtist} ${rawTitle}`);
            if (primaryArtist && (primaryArtist !== rawArtist || cleanTitle !== rawTitle)) {
              queries.push(`${primaryArtist} ${cleanTitle}`);
            }
          } else {
            queries.push(rawTitle);
          }

          let match = null;
          for (const q of queries) {
            const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=5&country=IT`;
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 4000);
            const res = await fetch(url, { signal: ctrl.signal });
            clearTimeout(timer);
            if (!res.ok) continue;
            const data = await res.json();
            if (!data.results || data.results.length === 0) continue;

            // Valida che il brano trovato su iTunes corrisponda effettivamente al titolo cercato E all'artista
            match = data.results.find(x => 
              x.previewUrl &&
              !x.trackName.toLowerCase().includes('karaoke') &&
              !x.artistName.toLowerCase().includes('karaoke') &&
              this.isTitleMatch(cleanTitle || rawTitle, x.trackName) &&
              this.isArtistMatch(rawArtist, x.artistName)
            );

            if (match) break;
          }

          // Se iTunes non risponde o è bloccato da Akamai (403), usa Deezer JSONP come fallback istantaneo
          if (!match) {
            for (const q of queries) {
              try {
                const dz = await fetchDeezerTrack(q, cleanTitle || rawTitle, rawArtist);
                // Valida corrispondenza rigorosa titolo e artista prima di accettare il brano da Deezer
                if (dz && dz.previewUrl && this.isTitleMatch(cleanTitle || rawTitle, dz.title) && this.isArtistMatch(rawArtist, dz.artist)) {
                  match = {
                    trackId: 'dz_' + Math.random().toString(36).slice(2, 8),
                    trackName: dz.title,
                    artistName: dz.artist,
                    previewUrl: dz.previewUrl,
                    artworkUrl100: dz.artworkUrl,
                    releaseDate: dz.year ? `${dz.year}-01-01` : null
                  };
                  break;
                }
              } catch (e) {}
            }
          }

          if (match) {
            const hdArtwork = match.artworkUrl100 ? match.artworkUrl100.replace('100x100bb', '600x600bb') : (match.artworkUrl60 || '');
            const year = match.releaseDate ? String(new Date(match.releaseDate).getFullYear()) : '2023';

            const trackObj = {
              id: `tr_${match.trackId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              title: match.trackName,
              artist: match.artistName,
              year: year,
              previewUrl: match.previewUrl,
              artworkUrl: hdArtwork,
              isCustom: true
            };

            // Pre-carica in cache audio nativo
            this.audioEngine.cache.set(trackObj.id, {
              previewUrl: match.previewUrl,
              artworkUrl: hdArtwork,
              year: year,
              title: match.trackName,
              artist: match.artistName
            });

            return trackObj;
          }
        } catch (e) {
          return null;
        }
      });

      const batchResults = await Promise.all(promises);
      batchResults.forEach(r => {
        if (r) {
          // Deduplica rigorosamente per evitare di inserire la stessa canzone più volte nella playlist
          const normTitle = this.normalizeString(r.title);
          if (!resolvedTracks.some(existing => this.normalizeString(existing.title) === normTitle)) {
            resolvedTracks.push(r);
          }
        }
      });

      if (onProgress) {
        onProgress(resolvedTracks.length, Math.min(i + batchSize, total), total);
      }
    }

    return resolvedTracks;
  }

  async handleSaveCustomPlaylist() {
    const name = this.dom.customPlaylistNameInput.value.trim() || 'Playlist Personalizzata';
    const rawText = this.dom.customPlaylistTracksArea.value;
    const lines = rawText.split('\n')
      .map(l => l.replace(/^\s*\d+\s*[\.\-\)]\s*/, '').replace(/\s+by\s+/i, ' - ').trim())
      .filter(l => l.length > 2);

    if (lines.length < 3) {
      alert("Inserisci almeno 3-5 canzoni per comporre una partita valida (una canzone per riga).");
      return;
    }

    const originalBtnText = this.dom.btnSaveCustomLabel.textContent;
    this.dom.btnSaveCustomLabel.textContent = "Verifica brani su Apple Music...";
    this.dom.btnSaveCustomPlaylist.setAttribute('disabled', 'true');

    try {
      const resolvedTracks = await this.resolveTracksWithAppleMusic(lines);

      if (resolvedTracks.length === 0) {
        alert("Nessuna delle canzoni inserite è stata trovata con anteprima audio su Apple Music. Controlla che i titoli siano scritti correttamente.");
        return;
      }

      // Crea e salva la playlist personalizzata
      const customCategory = {
        id: `custom_${Date.now()}`,
        name: name,
        icon: '🟢',
        description: `${resolvedTracks.length} brani reali verificati`,
        tracks: resolvedTracks,
        isCustom: true
      };

      this.customPlaylists = [customCategory, ...this.customPlaylists];
      this.saveCustomPlaylists();

      // Aggiungi tutti i brani all'autocomplete
      resolvedTracks.forEach(tr => {
        if (!this.allKnownTracks.some(k => this.normalizeString(k.title) === this.normalizeString(tr.title))) {
          this.allKnownTracks.push(tr);
        }
      });

      this.closeCustomPlaylistModal();
      this.renderCategories();
      this.selectCategory(customCategory);

      this.showSpotifyStatus(`✓ Playlist "${name}" creata con ${resolvedTracks.length} brani reali verificati!`, "success");

    } catch (err) {
      console.error("Errore salvataggio playlist personalizzata:", err);
      alert("Si è verificato un errore durante la verifica dei brani.");
    } finally {
      this.dom.btnSaveCustomLabel.textContent = originalBtnText;
      this.dom.btnSaveCustomPlaylist.removeAttribute('disabled');
    }
  }

  async handleSpotifyLinkLoad() {
    const rawUrl = this.dom.spotifyUrlInput.value.trim();
    if (!rawUrl) {
      this.showSpotifyStatus("Incolla prima un link valido di una playlist Spotify.", "error");
      return;
    }

    if (rawUrl.includes('/track/')) {
      this.showSpotifyStatus("Hai inserito il link di una singola traccia. Incolla il link di una Playlist completa!", "error");
      return;
    }

    const match = rawUrl.match(/playlist\/([a-zA-Z0-9]+)/);
    if (!match) {
      this.showSpotifyStatus("URL non riconosciuto. Usa il formato: https://open.spotify.com/playlist/...", "error");
      return;
    }

    const playlistId = match[1];
    const originalBtnText = this.dom.btnLoadSpotify.textContent;
    this.dom.btnLoadSpotify.setAttribute('disabled', 'true');
    this.dom.btnLoadSpotify.textContent = "Caricamento...";
    this.dom.btnStartGame.setAttribute('disabled', 'true');
    this.dom.btnStartLabel.textContent = "Analisi playlist Spotify in corso...";
    this.showSpotifyStatus("🔍 Analisi playlist ed estrazione brani da Spotify in corso...", "loading");

    try {
      // 1. oEmbed Spotify per estrarre il nome autentico della playlist
      let playlistTitle = "Playlist Spotify";
      try {
        const oEmbedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent('https://open.spotify.com/playlist/' + playlistId)}`;
        const oRes = await fetch(oEmbedUrl);
        if (oRes.ok) {
          const oData = await oRes.json();
          if (oData.title) playlistTitle = oData.title;
        }
      } catch (e) {
        console.warn("oEmbed Spotify fallito:", e);
      }

      // 2. Estrazione tracce autentiche dalla playlist tramite lettore embed
      let rawTracks = [];
      try {
        const jinaUrl = `https://r.jina.ai/https://open.spotify.com/embed/playlist/${playlistId}`;
        const ctrl = new AbortController();
        const timeout = setTimeout(() => ctrl.abort(), 16000);
        const jRes = await fetch(jinaUrl, { signal: ctrl.signal, headers: { 'X-No-Cache': 'true' } });
        clearTimeout(timeout);

        if (jRes.ok) {
          const text = await jRes.text();
          
          const seenRaw = new Set();

          // Pattern 1: Heading markdown (### Title \n #### Artist)
          const regex1 = /###\s+([^\n\r]+)[\r\n]+####\s+(?:E\s+)?([^\n\r]+)/g;
          let m;
          while ((m = regex1.exec(text)) !== null) {
            const title = m[1].trim();
            let artist = m[2].trim().replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1');
            const key = (title + '|' + artist).toLowerCase();
            if (title && artist && !seenRaw.has(key) && !title.toLowerCase().includes('page not found') && !title.toLowerCase().includes('spotify')) {
              seenRaw.add(key);
              rawTracks.push({ title, artist });
            }
          }

          // Pattern 2: Numbered list format (1. **Title** by Artist)
          if (rawTracks.length === 0) {
            const regex2 = /\d+\.\s+\*\*([^\*]+)\*\*\s+(?:by|-)\s+([^\n\r]+)/gi;
            while ((m = regex2.exec(text)) !== null) {
              const title = m[1].trim();
              const artist = m[2].trim();
              const key = (title + '|' + artist).toLowerCase();
              if (title && artist && !seenRaw.has(key)) {
                seenRaw.add(key);
                rawTracks.push({ title, artist });
              }
            }
          }

          // Pattern 3: Line items
          if (rawTracks.length === 0) {
            const lines = text.split('\n');
            for (let i = 0; i < lines.length - 1; i++) {
              const line = lines[i].trim();
              const nextLine = lines[i+1].trim();
              if (line.startsWith('### ') && nextLine.startsWith('#### ')) {
                const title = line.replace(/^###\s+/, '').trim();
                const artist = nextLine.replace(/^####\s+(?:E\s+)?/, '').trim();
                const key = (title + '|' + artist).toLowerCase();
                if (title && artist && !seenRaw.has(key)) {
                  seenRaw.add(key);
                  rawTracks.push({ title, artist });
                }
              }
            }
          }
        }
      } catch (e) {
        console.warn("Estrazione automatica tracce Spotify fallita:", e);
      }

      // 3. Se abbiamo estratto con successo brani reali dalla playlist Spotify:
      if (rawTracks.length > 0) {
        this.showSpotifyStatus(`Trovati ${rawTracks.length} brani in "${playlistTitle}"! Verifica anteprime audio...`, "loading");

        // Risolvi l'intera playlist (fino a 100 brani) per garantire massima varietà e casualità
        const tracksToResolve = rawTracks.slice(0, 100);
        const resolvedTracks = await this.resolveTracksWithAppleMusic(tracksToResolve, (resolvedCount, processedCount, total) => {
          this.showSpotifyStatus(`Verifica brani... (${processedCount}/${total} analizzati, ${resolvedCount} con anteprima pronta)`, "loading");
        });

        if (resolvedTracks.length >= 3) {
          const customCategory = {
            id: `spotify_${playlistId}_${Date.now()}`,
            name: playlistTitle,
            icon: '🟢',
            description: `${resolvedTracks.length} brani estratti dalla tua playlist Spotify`,
            tracks: resolvedTracks,
            isCustom: true,
            spotifyUrl: rawUrl
          };

          // Salva in customPlaylists eliminando eventuali vecchie playlist di test o duplicate
          this.customPlaylists = [
            customCategory,
            ...this.customPlaylists.filter(c => !c.id.startsWith(`spotify_${playlistId}`) && !c.name?.toLowerCase().includes('top 100 most streamed'))
          ];
          this.saveCustomPlaylists();

          // Aggiungi a allKnownTracks per autocomplete
          resolvedTracks.forEach(tr => {
            if (!this.allKnownTracks.some(k => this.normalizeString(k.title) === this.normalizeString(tr.title))) {
              this.allKnownTracks.push(tr);
            }
          });

          this.renderCategories();
          this.selectCategory(customCategory);

          this.showSpotifyStatus(`✓ Playlist "${playlistTitle}" caricata con ${resolvedTracks.length} brani pronti! Avvio partita...`, "success");
          
          // Avvia direttamente e senza equivoci la partita con la playlist appena caricata
          setTimeout(() => {
            this.startNewGame();
          }, 350);
          return;
        }
      }

      // 4. Se Spotify non permette l'estrazione diretta (playlist privata o non indicizzata)
      this.showSpotifyStatus(`Playlist rilevata: "${playlistTitle}". Spotify limita l'accesso automatico a questa playlist privata. Inserisci o incolla i brani nel compositore.`, "error");
      this.openCustomPlaylistModal(
        playlistTitle,
        rawTracks.map(t => `${t.title} - ${t.artist}`).join('\n')
      );

    } catch (err) {
      console.error("Errore importazione playlist Spotify:", err);
      this.showSpotifyStatus("Impossibile importare la playlist. Verifica che il link sia pubblico.", "error");
    } finally {
      this.dom.btnLoadSpotify.removeAttribute('disabled');
      this.dom.btnLoadSpotify.textContent = originalBtnText;
      this.dom.btnStartGame.removeAttribute('disabled');
      this.updateStartButtonLabel();
    }
  }

  showSpotifyStatus(msg, type) {
    this.dom.spotifyStatusMsg.textContent = msg;
    this.dom.spotifyStatusMsg.className = `spotify-status ${type}`;
  }

  // ==========================================================================
  // SCHERMATA 2: AVVIO E GESTIONE DELLA PARTITA
  // ==========================================================================
  /**
   * Estrae dinamicamente e in modo realmente casuale un pool di brani da Apple Music / iTunes.
   * Alterna artisti famosi del genere e ricerche tematiche, garantendo varietà infinita.
   */
  async fetchDynamicTracksForCategory(category) {
    // Solo artisti della categoria: niente ricerche di genere libere, che
    // Apple riempie con brani a caso (Tony Boy e Battisti in "Napoli").
    const featured = category.featuredArtists || [];
    if (!featured.length) return [];
    const selected = this.shuffleArray(featured).slice(0, Math.min(4, featured.length));
    const sets = await Promise.all(selected.map(artist =>
      this.fetchArtistTracks(artist).catch(() => [])
    ));
    const candidates = [];
    sets.forEach((tracks, i) => {
      (tracks || [])
        .filter(t => isArtistMatchGlobal(selected[i], t.artist))
        .forEach(t => candidates.push(t));
    });
    return Core.uniqueTracks(candidates);
  }

  async fetchArtistTracks(artist) {
    const preloaded = (window.ARTIST_CATALOG || {})[artist];
    if (preloaded && preloaded.length >= TOTAL_SONGS_PER_GAME) {
      // Catalogo pre-scaricato: partenza immediata, niente attesa API.
      const tracks = preloaded.filter(t => isArtistMatchGlobal(artist, t.artist)).map(t => ({ ...t, isDynamic: true }));
      tracks.forEach(t => this.audioEngine.cache.set(t.id, { ...t }));
      return Core.uniqueTracks(tracks);
    }
    const candidates = [];
    const pushAppleTrack = (item) => {
      if (!item.previewUrl || !item.trackName) return;
      const track = {
        id: `artist_${item.trackId}`,
        title: item.trackName,
        artist: item.artistName,
        year: item.releaseDate ? String(new Date(item.releaseDate).getFullYear()) : '',
        previewUrl: item.previewUrl,
        artworkUrl: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '600x600bb') : item.artworkUrl60,
        isDynamic: true
      };
      candidates.push(track);
      this.audioEngine.cache.set(track.id, { ...track });
    };
    try {
      // Prima risolvi il VERO artista Apple (artistId): la ricerca per nome
      // mescola omonimi stranieri (es. un altro "Tony Boy" americano del 2008).
      const artistUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=musicArtist&limit=10&country=IT`;
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 5000);
      const artistRes = await fetch(artistUrl, { signal: ctrl.signal });
      let artistId = null;
      if (artistRes.ok) {
        const artistData = await artistRes.json();
        const exact = (artistData.results || []).filter(r =>
          (r.artistName || '').toLowerCase() === artist.toLowerCase() && r.artistId);
        const chosen = exact.find(r => r.primaryGenreName) || exact[0];
        if (chosen) artistId = chosen.artistId;
      }
      if (artistId) {
        const lookupUrl = `https://itunes.apple.com/lookup?id=${artistId}&entity=song&limit=200&country=IT`;
        const res = await fetch(lookupUrl, { signal: ctrl.signal });
        if (res.ok) {
          const data = await res.json();
          (data.results || [])
            .filter(item => item.wrapperType === 'track' && isArtistMatchGlobal(artist, item.artistName))
            .forEach(pushAppleTrack);
        }
      } else {
        // Riserva: ricerca per nome, solo se l'artista non si risolve.
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=50&country=IT`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (res.ok) {
          const data = await res.json();
          (data.results || [])
            .filter(item => isArtistMatchGlobal(artist, item.artistName))
            .forEach(pushAppleTrack);
        }
      }
      clearTimeout(timeout);
    } catch (e) {}

    if (Core.uniqueTracks(candidates).length < TOTAL_SONGS_PER_GAME) {
      try {
        const dz = await fetchDeezerSearchList(artist, 25);
        dz.filter(item => item.previewUrl && isArtistMatchGlobal(artist, item.artist)
          && (!item.year || Number(item.year) >= 2015)).forEach(item => {
          candidates.push({ ...item, id: `artist_${item.id}` });
        });
      } catch (e) {}
    }
    return Core.uniqueTracks(candidates);
  }

  async startDailyGame() {
    const today = this.todayKey();
    this.gameMode = 'solo';
    this.setGameMode('solo');
    this.gameKind = 'daily';
    this.dailyDateKey = today;
    this.dailyScored = !this.dailyResults[today];
    this.selectedArtist = null;
    this.selectedCategory = {
      id: `daily-${today}`,
      name: `Sfida del ${this.dateLabel(today)}`,
      icon: '📅',
      description: 'Stesse 10 canzoni per tutti',
      tracks: Core.pickDailyTracks(this.dailyPool, today, TOTAL_SONGS_PER_GAME),
      isDaily: true
    };
    await this.startNewGame({ daily: true });
  }

  markTrackPlayed(track) {
    const key = Core.trackKey(track);
    if (!key) return;
    this.playedTrackKeys = [key, ...this.playedTrackKeys.filter(k => k !== key)].slice(0, 300);
    this.saveJSON(STORAGE_KEYS.playedTracks, this.playedTrackKeys);
  }

  async startNewGame(options = {}) {
    this.audioEngine.stopPlayback();

    if (this.gameMode === 'duo' && this.duoType === 'online') {
      this.handleOnlineNotReady('create');
      this.dom.onlineStatusText.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Creazione sfida asincrona: si gioca in singolo, a fine partita
    // si crea la sfida con le canzoni effettivamente giocate.
    if (this.gameMode === 'duo' && this.duoType === 'async' && !options.challenge) {
      this.creatingAsyncChallenge = true;
      this.gameMode = 'solo';
    }
    if (options.challenge) this.creatingAsyncChallenge = false;

    const spotifyUrlInInput = this.dom.spotifyUrlInput ? this.dom.spotifyUrlInput.value.trim() : '';
    if (!options.daily && spotifyUrlInInput && spotifyUrlInInput.includes('spotify.com/playlist') && (!this.selectedCategory.isCustom || this.selectedCategory.spotifyUrl !== spotifyUrlInInput)) {
      await this.handleSpotifyLinkLoad();
      return;
    }

    if (!options.daily && !options.challenge) {
      if (this.selectedCategory.isCustom) this.gameKind = 'standard';
      else if (this.selectedCategory.artistOnly) this.gameKind = 'artist';
      else if (this.gameKind !== 'daily') this.gameKind = 'standard';
      // Rigiocare la sfida dai risultati resta sfida, ma non conta più.
      if (this.gameKind === 'daily') this.dailyScored = false;
    }

    this.playerNames = {
      a: (this.dom.playerANameInput.value || '').trim() || this.profile.name || 'Giocatore A',
      b: (this.dom.playerBNameInput.value || '').trim() || 'Giocatore B'
    };
    if (this.playerNames.a === 'Giocatore A' && this.profile.name) this.playerNames.a = this.profile.name;

    const originalBtnText = this.dom.btnStartLabel.textContent;
    this.dom.btnStartLabel.textContent = 'Preparazione partita...';
    this.dom.btnStartGame.setAttribute('disabled', 'true');

    try {
      let pool = [];
      if (this.gameKind === 'challenge') {
        // Stesse canzoni, stesso ordine, nessuna sostituzione con riserve:
        // la sfida deve essere identica per creatore e amici.
        this.playlist = [...(this.selectedCategory.tracks || [])];
        this.reservePool = [];
        this.totalSongsInGame = this.playlist.length;
      } else if (this.gameKind === 'daily') {
        // Niente anti-ripetizione personale: devono essere uguali per tutti.
        pool = [...this.selectedCategory.tracks];
        // Riserve deterministiche nel caso un'anteprima non si trovi.
        const dailyKeys = new Set(pool.map(t => Core.trackKey(t)));
        const reserves = Core.pickDailyTracks(
          this.dailyPool.filter(t => !dailyKeys.has(Core.trackKey(t))),
          `${this.dailyDateKey}-reserve`,
          10
        );
        this.playlist = pool.slice(0, TOTAL_SONGS_PER_GAME);
        this.reservePool = reserves;
        this.totalSongsInGame = this.playlist.length;
      } else if (this.selectedCategory.isCustom) {
        pool = Core.uniqueTracks(this.selectedCategory.tracks || []);
        const ordered = Core.pickFreshTracks(pool, this.playedTrackKeys, pool.length);
        this.totalSongsInGame = Math.min(TOTAL_SONGS_PER_GAME, ordered.length);
        this.playlist = ordered.slice(0, this.totalSongsInGame);
        this.reservePool = ordered.slice(this.totalSongsInGame);
      } else if (this.gameKind === 'artist') {
        const artistTracks = await this.fetchArtistTracks(this.selectedCategory.artistOnly);
        pool = Core.uniqueTracks([...artistTracks, ...(this.selectedCategory.tracks || [])]);
        const ordered = Core.pickFreshTracks(pool, this.playedTrackKeys, Math.max(TOTAL_SONGS_PER_GAME, pool.length));
        this.totalSongsInGame = Math.min(TOTAL_SONGS_PER_GAME, ordered.length);
        this.playlist = ordered.slice(0, this.totalSongsInGame);
        this.reservePool = ordered.slice(this.totalSongsInGame);
      } else {
        const dynamicTracks = await this.fetchDynamicTracksForCategory(this.selectedCategory);
        pool = Core.uniqueTracks([...(this.selectedCategory.tracks || []), ...dynamicTracks]);
        let ordered = Core.pickFreshTracks(pool, this.playedTrackKeys, Math.max(30, pool.length));
        // Mai riempire con brani fuori categoria: meglio solo quelli veri.
        this.totalSongsInGame = Math.min(TOTAL_SONGS_PER_GAME, ordered.length);
        this.playlist = ordered.slice(0, this.totalSongsInGame);
        this.reservePool = ordered.slice(this.totalSongsInGame);
      }

      this.playlist.forEach(tr => {
        if (!this.allKnownTracks.some(k => Core.trackKey(k) === Core.trackKey(tr))) {
          this.allKnownTracks.push(tr);
        }
      });
    } catch (e) {
      console.warn('Fallback to baseline tracks:', e);
      const pool = Core.uniqueTracks(this.selectedCategory.tracks || this.allKnownTracks);
      const ordered = (this.gameKind === 'daily' || this.gameKind === 'challenge') ? pool : Core.pickFreshTracks(pool, this.playedTrackKeys, pool.length);
      this.totalSongsInGame = Math.min(TOTAL_SONGS_PER_GAME, ordered.length);
      this.playlist = ordered.slice(0, this.totalSongsInGame);
      this.reservePool = ordered.slice(this.totalSongsInGame);
    } finally {
      this.dom.btnStartLabel.textContent = originalBtnText;
      this.dom.btnStartGame.removeAttribute('disabled');
      this.updateStartButtonLabel();
    }

    if (!this.playlist.length) {
      alert('Non ho trovato brani con anteprima per questa scelta. Controlla la connessione e riprova.');
      return;
    }

    this.currentSongIndex = 0;
    this.soloScore = 0;
    this.history = [];
    this.streaks = { solo: 0, a: 0, b: 0 };
    this.tiebreakExtensions = 0;
    this.resultRecorded = false;
    this.duoState = { scoreA: 0, scoreB: 0, historyA: [], historyB: [] };

    this.showScreen('game');
    this.setupTurnUI();
    this.loadActiveSong();
  }

  getCurrentPlayer() {
    if (this.gameMode === 'solo') return 'solo';
    // 1 vs 1: Turni alterni (Index 0 = Player A, Index 1 = Player B, etc.)
    return this.currentSongIndex % 2 === 0 ? 'player-a' : 'player-b';
  }

  setupTurnUI() {
    const player = this.getCurrentPlayer();
    if (this.gameMode === 'solo') {
      this.setTheme('player-a');
      this.dom.turnBanner.classList.add('hidden');
      this.dom.scoreValText.textContent = this.soloScore;
    } else {
      const isA = player === 'player-a';
      this.setTheme(isA ? 'player-a' : 'player-b');
      this.dom.turnBanner.classList.remove('hidden');
      this.dom.turnBannerText.textContent = `Turno di: ${isA ? this.playerNames.a : this.playerNames.b}`;
      this.dom.scoreValText.textContent = isA ? this.duoState.scoreA : this.duoState.scoreB;
    }
    this.dom.gameCategoryTitle.textContent = this.selectedCategory.name;
    this.dom.gameSongCounter.textContent = `Canzone ${this.currentSongIndex + 1} di ${this.totalSongsInGame || TOTAL_SONGS_PER_GAME}`;
  }

  async loadActiveSong(replacementCount = 0) {
    this.roundLocked = false;
    this.currentAttempt = 1;
    this.selectedGuess = null;
    this.clearSearchInput();
    this.audioEngine.stopPlayback();
    this.resetPlayProgressUI();

    const currentTrack = this.playlist[this.currentSongIndex];
    if (!currentTrack) return;

    this.dom.cardGenrePill.textContent = this.selectedCategory.name;
    // Anno sempre visibile, per scelta di Domenico, anche in Difficile.
    this.dom.cardYearPill.textContent = currentTrack.year || 'Anno ?';
    this.dom.cardAttemptTitle.textContent = 'TENTATIVO 1/6';
    this.dom.mysterySongTitle.textContent = 'Canzone Sconosciuta';
    this.dom.mysteryArtistName.textContent = 'Artista Sconosciuto';
    this.dom.mysteryCardElem.classList.remove('playing');
    this.renderAttemptSlots();
    this.updatePlayIntervalUI();
    this.renderMultipleChoices();

    this.isLoadingSongData = true;
    this.dom.playFeedbackStatus.textContent = replacementCount ? 'Audio non trovato: sostituisco il brano...' : 'Caricamento audio...';
    let details = await this.audioEngine.fetchTrackDetails(currentTrack);
    if (!details || !details.previewUrl) {
      // Un secondo tentativo pulito, poi sostituzione senza perdere il round.
      details = await this.audioEngine.fetchTrackDetails(currentTrack, true);
    }
    this.currentSongData = details;
    this.isLoadingSongData = false;

    if (!details || !details.previewUrl) {
      const replacement = (this.reservePool || []).find(t =>
        !this.playlist.some(p => Core.trackKey(p) === Core.trackKey(t))
      );
      if (replacement && replacementCount < 8) {
        this.reservePool = this.reservePool.filter(t => Core.trackKey(t) !== Core.trackKey(replacement));
        this.playlist[this.currentSongIndex] = replacement;
        return this.loadActiveSong(replacementCount + 1);
      }
      this.dom.playFeedbackStatus.textContent = 'Audio non disponibile: salta pure, non è colpa tua';
      this.dom.cardYearPill.textContent = currentTrack.year || details?.year || 'Anno ?';
      return;
    }

    this.audioEngine.prepareTrack(details.previewUrl);
    this.dom.playFeedbackStatus.textContent = 'Tocca per ascoltare';
    this.dom.cardYearPill.textContent = details.year || currentTrack.year || 'Anno ?';

    if (this.currentSongIndex + 1 < this.playlist.length) {
      this.audioEngine.fetchTrackDetails(this.playlist[this.currentSongIndex + 1]);
    }
  }

  async renderMultipleChoices() {
    const easy = this.currentSteps() && Core.DIFFICULTIES[this.gameKind === 'daily' ? 'normal' : this.difficulty].multipleChoice;
    this.dom.multipleChoiceBox.classList.toggle('hidden', !easy);
    if (this.dom.easySkipRow) this.dom.easySkipRow.classList.toggle('hidden', !easy);
    this.dom.guessInputSection.classList.toggle('hidden', Boolean(easy));
    if (!easy) {
      this.currentChoices = [];
      this.dom.multipleChoiceBox.innerHTML = '';
      return;
    }
    const current = this.playlist[this.currentSongIndex];
    const songIndex = this.currentSongIndex;
    // Facile: tutte e 4 le opzioni dello stesso artista, così conta il titolo.
    const sameArtist = t => isArtistMatchGlobal(current.artist, t.artist)
      && Core.trackKey(t) !== Core.trackKey(current)
      && this.normalizeString(t.title) !== this.normalizeString(current.title);
    let pool = Core.uniqueTracks([
      ...(this.selectedCategory.tracks || []), ...this.playlist,
      ...this.allKnownTracks, ...this.reservePool
    ]).filter(sameArtist);
    if (pool.length < 3) {
      try {
        const artistTracks = await this.fetchArtistTracks(current.artist);
        if (songIndex !== this.currentSongIndex) return;
        pool = Core.uniqueTracks([...pool, ...(artistTracks || [])]).filter(sameArtist);
      } catch (e) { /* restano le opzioni locali */ }
    }
    let distractors = this.shuffleArray(pool).slice(0, 3);
    if (distractors.length < 3) {
      // Ripiego raro: artista con pochissimi brani noti.
      const others = Core.uniqueTracks([...(this.selectedCategory.tracks || []), ...this.allKnownTracks])
        .filter(t => Core.trackKey(t) !== Core.trackKey(current)
          && !distractors.some(d => Core.trackKey(d) === Core.trackKey(t)));
      distractors = [...distractors, ...this.shuffleArray(others).slice(0, 3 - distractors.length)];
    }
    if (songIndex !== this.currentSongIndex) return;
    this.currentChoices = this.shuffleArray([current, ...distractors]);
    this.dom.multipleChoiceBox.innerHTML = '';
    this.currentChoices.forEach(choice => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.choiceId = String(choice.id || '');
      btn.innerHTML = `<strong>${this.escapeHTML(choice.title)}</strong><span>${this.escapeHTML(choice.artist)}${choice.year ? ` · ${this.escapeHTML(String(choice.year))}` : ''}</span>`;
      btn.addEventListener('click', () => {
        this.selectedGuess = choice;
        this.dom.guessSearchInput.value = `${choice.title} - ${choice.artist}`;
        this.handleSubmitGuess();
      });
      this.dom.multipleChoiceBox.appendChild(btn);
    });
  }

  renderAttemptSlots() {
    const slots = this.dom.attemptsTrackers.querySelectorAll('.attempt-slot');
    slots.forEach((slot, idx) => {
      const stepNum = idx + 1;
      slot.className = 'attempt-slot';
      slot.textContent = stepNum;

      if (stepNum === this.currentAttempt) {
        slot.classList.add('active');
      } else if (stepNum < this.currentAttempt) {
        // Marcato come tentativo sprecato/errato in precedenza
        slot.classList.add('wrong');
      }
    });
  }

  updatePlayIntervalUI() {
    const currentStepConfig = this.currentSteps()[this.currentAttempt - 1];
    this.dom.playTimeSecondsTag.textContent = currentStepConfig.label;
    this.dom.cardAttemptTitle.textContent = `TENTATIVO ${this.currentAttempt}/6`;
    this.resetPlayProgressUI();
  }

  resetPlayProgressUI() {
    this.dom.iconPlayState.classList.remove('hidden');
    this.dom.iconPauseState.classList.add('hidden');
    this.dom.playCircleProgress.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE;
    this.dom.mysteryCardElem.classList.remove('playing');
  }

  // ==========================================================================
  // GESTIONE AUDIO NATIVO
  // ==========================================================================
  handlePlayAudioTap() {
    if (this.audioEngine.isPlaying) {
      this.audioEngine.stopPlayback();
      this.resetPlayProgressUI();
      this.dom.playFeedbackStatus.textContent = "In pausa. Tocca per ascoltare";
      return;
    }

    if (this.isLoadingSongData) {
      this.dom.playFeedbackStatus.textContent = "Caricamento audio in corso, attendi...";
      return;
    }

    if (!this.currentSongData || !this.currentSongData.previewUrl) {
      this.dom.playFeedbackStatus.textContent = "Audio non disponibile per questo brano";
      return;
    }

    const currentStepConfig = this.currentSteps()[this.currentAttempt - 1];
    const durationSeconds = currentStepConfig.seconds;

    // Aggiorna UI a stato "In riproduzione"
    this.dom.iconPlayState.classList.add('hidden');
    this.dom.iconPauseState.classList.remove('hidden');
    this.dom.mysteryCardElem.classList.add('playing');
    this.dom.playFeedbackStatus.textContent = `Ascolto (${currentStepConfig.label})...`;

    this.audioEngine.playStepClip(
      this.currentSongData.previewUrl,
      durationSeconds,
      (progress) => {
        // Anima anello circolare SVG
        const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
        this.dom.playCircleProgress.style.strokeDashoffset = offset;
      },
      () => {
        // Al termine esatto del clip temporale
        this.resetPlayProgressUI();
        this.dom.playFeedbackStatus.textContent = "Tocca per riascoltare";
      }
    );
  }

  // ==========================================================================
  // AUTOCOMPLETE LIVE & RICERCA CANZONI (Locale + Live Apple Music / Deezer JSONP)
  // ==========================================================================
  normalizeForSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  localSearchMatches(query) {
    const tokens = this.normalizeForSearch(query).split(' ').filter(Boolean);
    if (!tokens.length) return [];
    const pool = [...(this.playlist || []), ...this.allKnownTracks];
    const seen = new Set();
    const scored = [];
    pool.forEach(track => {
      const sig = this.normalizeString(track.title) + '|' + this.normalizeString(track.artist);
      if (seen.has(sig)) return;
      seen.add(sig);
      const haystack = this.normalizeForSearch(`${track.title} ${track.artist}`);
      if (!tokens.every(t => haystack.includes(t))) return;
      const title = this.normalizeForSearch(track.title);
      const score = title.startsWith(tokens.join(' ')) ? 0 : title.includes(tokens[0]) ? 1 : 2;
      scored.push({ track, score });
    });
    return scored.sort((a, b) => a.score - b.score).slice(0, 6).map(x => x.track);
  }

  async fetchAppleSuggestions(clean) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2800);
    try {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&entity=song&limit=15&country=IT`;
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) return []; // 403/429 rate-limit: copre Deezer
      const data = await res.json();
      return (data.results || []).map(item => ({
        id: `itunes_${item.trackId}`,
        title: item.trackName,
        artist: item.artistName,
        artworkUrl: item.artworkUrl60 || item.artworkUrl100,
        year: item.releaseDate ? new Date(item.releaseDate).getFullYear() : '',
        isOnline: true
      }));
    } catch (e) {
      return [];
    } finally {
      clearTimeout(timer);
    }
  }

  async fetchOnlineSuggestions(query) {
    const clean = this.normalizeForSearch(query);
    if (clean.length < 2) return [];
    if (this.itunesSearchCache.has(clean)) return this.itunesSearchCache.get(clean);
    // Apple e Deezer in parallelo: se Apple rate-limita (403/429) o è lento,
    // i suggerimenti Deezer arrivano comunque. Mai cache di risultati vuoti.
    const [apple, deezer] = await Promise.all([
      this.fetchAppleSuggestions(clean),
      fetchDeezerSearchList(clean, 15).catch(() => [])
    ]);
    const merged = [];
    const seen = new Set();
    [...apple, ...deezer].forEach(item => {
      const sig = this.normalizeString(item.title) + '|' + this.normalizeString(item.artist);
      if (seen.has(sig)) return;
      seen.add(sig);
      merged.push(item);
    });
    if (merged.length) this.itunesSearchCache.set(clean, merged);
    return merged;
  }

  handleSearchInput(query) {
    if (this.selectedGuess && query.trim() !== `${this.selectedGuess.title} - ${this.selectedGuess.artist}`) this.selectedGuess = null;
    const difficulty = this.gameKind === 'daily' ? 'normal' : this.difficulty;
    if (difficulty === 'easy') return;
    const cleanQuery = query.trim();
    if (difficulty === 'hard') {
      // Difficile: si scrive a memoria, niente autocomplete.
      this.dom.autocompleteDropdown.classList.add('hidden');
      this.dom.btnClearSearch.classList.toggle('hidden', !cleanQuery);
      if (cleanQuery.length >= 2) this.dom.btnSubmitGuess.removeAttribute('disabled');
      else this.dom.btnSubmitGuess.setAttribute('disabled', 'true');
      return;
    }

    if (!cleanQuery) {
      this.searchSeq = (this.searchSeq || 0) + 1;
      this.dom.btnClearSearch.classList.add('hidden');
      this.dom.autocompleteDropdown.classList.add('hidden');
      this.selectedGuess = null;
      this.dom.btnSubmitGuess.setAttribute('disabled', 'true');
      return;
    }
    this.dom.btnClearSearch.classList.remove('hidden');
    if (cleanQuery.length >= 2) this.dom.btnSubmitGuess.removeAttribute('disabled');
    if (cleanQuery.length < 2) {
      this.dom.autocompleteDropdown.classList.add('hidden');
      return;
    }

    // 1. Risultati locali istantanei, accent-insensitive, da 2 caratteri.
    const localMatches = this.localSearchMatches(cleanQuery);
    this.renderAutocompleteDropdown(localMatches, true);

    // 2. Online in background; solo l'ultima query digitata può ridisegnare.
    const seq = (this.searchSeq = (this.searchSeq || 0) + 1);
    if (this.searchDebounceTimer) clearTimeout(this.searchDebounceTimer);
    this.searchDebounceTimer = setTimeout(async () => {
      const onlineResults = await this.fetchOnlineSuggestions(cleanQuery);
      if (seq !== this.searchSeq) return;
      if (cleanQuery !== this.dom.guessSearchInput.value.trim()) return;
      const combined = [...localMatches];
      const seen = new Set(localMatches.map(t => this.normalizeString(t.title) + '|' + this.normalizeString(t.artist)));
      onlineResults.forEach(item => {
        const sig = this.normalizeString(item.title) + '|' + this.normalizeString(item.artist);
        if (!seen.has(sig)) { seen.add(sig); combined.push(item); }
      });
      this.renderAutocompleteDropdown(combined.slice(0, 10), false);
    }, 220);
  }

  renderAutocompleteDropdown(items, isSearchingMore) {
    this.dom.autocompleteDropdown.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'dropdown-empty';
      empty.textContent = isSearchingMore 
        ? 'Ricerca online su Apple Music...' 
        : 'Nessun suggerimento. Puoi comunque inviare ciò che hai scritto!';
      this.dom.autocompleteDropdown.appendChild(empty);
      this.dom.autocompleteDropdown.classList.remove('hidden');
      return;
    }

    items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'dropdown-item';
      li.setAttribute('role', 'option');

      const thumbHtml = item.artworkUrl 
        ? `<img src="${item.artworkUrl}" alt="cover" loading="lazy" />`
        : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`;

      li.innerHTML = `
        <div class="dropdown-item-thumb">${thumbHtml}</div>
        <div class="dropdown-item-info">
          <span class="item-song-title">${this.escapeHTML(item.title)}</span>
          <span class="item-song-artist">${this.escapeHTML(item.artist)}</span>
        </div>
      `;

      li.addEventListener('click', () => {
        this.selectGuessItem(item);
      });

      this.dom.autocompleteDropdown.appendChild(li);
    });

    this.dom.autocompleteDropdown.classList.remove('hidden');
  }

  selectGuessItem(item) {
    this.selectedGuess = item;
    this.dom.guessSearchInput.value = `${item.title} - ${item.artist}`;
    this.dom.autocompleteDropdown.classList.add('hidden');
    this.dom.btnSubmitGuess.removeAttribute('disabled');
  }

  clearSearchInput() {
    this.dom.guessSearchInput.value = '';
    this.selectedGuess = null;
    this.dom.btnClearSearch.classList.add('hidden');
    this.dom.autocompleteDropdown.classList.add('hidden');
    this.dom.btnSubmitGuess.setAttribute('disabled', 'true');
    if (this.searchDebounceTimer) {
      clearTimeout(this.searchDebounceTimer);
    }
  }

  // ==========================================================================
  // SALTA O INVIA TENTATIVO
  // ==========================================================================
  handleSkipAttempt() {
    if (this.roundLocked) return;
    this.audioEngine.stopPlayback();
    this.resetPlayProgressUI();

    // Segna lo slot corrente come sprecato/saltato
    const currentSlot = this.dom.attemptsTrackers.querySelector(`[data-step="${this.currentAttempt}"]`);
    if (currentSlot) currentSlot.classList.add('skipped');

    if (this.currentAttempt < 6) {
      this.currentAttempt++;
      this.renderAttemptSlots();
      this.updatePlayIntervalUI();
      this.clearSearchInput();
    } else {
      // 6 tentativi esauriti
      this.finishSongRound(false, 0);
    }
  }

  handleSubmitGuess() {
    if (this.roundLocked) return;
    const rawInput = this.dom.guessSearchInput.value.trim();
    if (!this.selectedGuess && !rawInput) return;

    // Se l'utente non ha selezionato dal dropdown ma ha premuto Invia o Invio, valuta il testo digitato
    const guessToEvaluate = this.selectedGuess || {
      title: rawInput,
      artist: ''
    };

    this.audioEngine.stopPlayback();
    this.resetPlayProgressUI();

    const activeTrack = this.playlist[this.currentSongIndex];
    
    // Normalizza e controlla uguaglianza con tolleranza elevata
    const isCorrect = this.isGuessCorrect(guessToEvaluate, activeTrack);

    if (isCorrect) {
      // Slot verde indovinato
      const currentSlot = this.dom.attemptsTrackers.querySelector(`[data-step="${this.currentAttempt}"]`);
      if (currentSlot) {
        currentSlot.classList.remove('active', 'wrong');
        currentSlot.classList.add('correct');
      }

      const pointsEarned = this.currentSteps()[this.currentAttempt - 1].points;
      this.finishSongRound(true, pointsEarned);

    } else {
      // Slot rosso errato
      const currentSlot = this.dom.attemptsTrackers.querySelector(`[data-step="${this.currentAttempt}"]`);
      if (currentSlot) {
        currentSlot.classList.remove('active');
        currentSlot.classList.add('wrong');
      }

      document.querySelectorAll('.choice-btn').forEach(btn => {
        if (btn.dataset.choiceId === String(guessToEvaluate.id || '')) {
          btn.classList.add('wrong-choice');
          btn.disabled = true;
        }
      });

      // Animazione scuotimento feedback visivo
      this.dom.mysteryCardElem.style.transform = 'translateX(-6px)';
      setTimeout(() => this.dom.mysteryCardElem.style.transform = 'translateX(6px)', 80);
      setTimeout(() => this.dom.mysteryCardElem.style.transform = 'translateX(0)', 160);

      if (this.currentAttempt < 6) {
        this.currentAttempt++;
        this.renderAttemptSlots();
        this.updatePlayIntervalUI();
        this.clearSearchInput();
      } else {
        // Fine tentativi
        this.finishSongRound(false, 0);
      }
    }
  }

  normalizeString(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // rimuove accenti
      .replace(/\(.*?\)|\[.*?\]/g, '') // rimuove parentesi e feat.
      .replace(/feat\..*|ft\..*|with.*/gi, '') // rimuove feat
      .replace(/[^a-z0-9]/g, '') // rimuove spazi e caratteri speciali
      .trim();
  }

  isGuessCorrect(guess, target) {
    if (!guess || !target) return false;
    if (guess.id && target.id && guess.id === target.id) return true;
    // Testo "Titolo - Artista" digitato a mano: separa le due parti.
    let gTitle = guess.title || '';
    let gArtist = guess.artist || '';
    if (!gArtist && gTitle.includes(' - ')) {
      const parts = gTitle.split(' - ');
      gTitle = parts[0];
      gArtist = parts.slice(1).join(' - ');
    }
    if (!isTitleMatchGlobal(gTitle, target.title)) return false;
    if (!gArtist.trim()) return true;
    return isArtistMatchGlobal(gArtist, target.artist)
      || isArtistMatchGlobal(target.artist, gArtist);
  }

  // ==========================================================================
  // SCHERMATA 3: RIVELAZIONE BRANO (Mockup 4)
  // ==========================================================================
  finishSongRound(guessed, basePoints) {
    if (this.roundLocked) return;
    this.roundLocked = true;
    const activeTrack = this.playlist[this.currentSongIndex];
    const player = this.getCurrentPlayer();
    const timeUsed = this.currentSteps()[this.currentAttempt - 1].label;
    const streakKey = player === 'solo' ? 'solo' : (player === 'player-a' ? 'a' : 'b');
    // Serie e bonus solo per risposte giuste al primo tentativo:
// sbagliare e poi correggere non deve premiare come un filotto.
    const firstTry = guessed && this.currentAttempt === 1;
    this.streaks[streakKey] = firstTry ? (this.streaks[streakKey] || 0) + 1 : 0;
    const bonus = firstTry ? Core.streakBonus(this.streaks[streakKey]) : 0;
    const points = basePoints + bonus;
    this.markTrackPlayed(activeTrack);

    // Registra dati nel punteggio
    const roundData = {
      song: activeTrack,
      details: this.currentSongData,
      guessed: guessed,
      attemptsUsed: guessed ? this.currentAttempt : 6,
      timeUsed: timeUsed,
      points: points,
      basePoints: basePoints,
      streakBonus: bonus,
      streak: this.streaks[streakKey],
      player: player
    };

    this.history.push(roundData);

    if (this.gameMode === 'solo') {
      this.soloScore += points;
      this.dom.scoreValText.textContent = this.soloScore;
      this.dom.revealDuoScores.classList.add('hidden');
    } else {
      if (player === 'player-a') {
        this.duoState.scoreA += points;
        this.duoState.historyA.push(roundData);
      } else {
        this.duoState.scoreB += points;
        this.duoState.historyB.push(roundData);
      }

      // Mostra punteggi parziali 1 vs 1
      this.dom.revealDuoScores.classList.remove('hidden');
      this.dom.duoRevealNameA.textContent = this.playerNames.a;
      this.dom.duoRevealNameB.textContent = this.playerNames.b;
      this.dom.duoRevealPtsA.textContent = `${this.duoState.scoreA} pt`;
      this.dom.duoRevealPtsB.textContent = `${this.duoState.scoreB} pt`;
    }

    // Configura Schermata Rivelazione
    this.setupRevealUI(roundData);
    this.showScreen('reveal');
  }

  setupRevealUI(roundData) {
    const details = this.currentSongData || {};
    
    if (this.dom.revealCategoryTitle) {
      this.dom.revealCategoryTitle.textContent = this.selectedCategory.name;
    }

    // Status Header
    if (roundData.guessed) {
      this.dom.revealStatusBanner.classList.remove('failed');
      this.dom.revealIconCircle.innerHTML = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
      this.dom.revealHeadline.textContent = "Fantastico!";
      this.dom.revealSubtitle.textContent = roundData.streakBonus ? `+${roundData.points} punti (bonus serie +${roundData.streakBonus})` : `+${roundData.points} Punti guadagnati`;
    } else {
      this.dom.revealStatusBanner.classList.add('failed');
      this.dom.revealIconCircle.innerHTML = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
      this.dom.revealHeadline.textContent = "Peccato!";
      this.dom.revealSubtitle.textContent = "Canzone non indovinata (0 pt)";
    }

    // Copertina Album HD e Titoli
    this.dom.revealAlbumArt.src = details.artworkUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80';
    this.dom.revealTrackName.textContent = details.title || roundData.song.title;
    this.dom.revealTrackArtist.textContent = details.artist || roundData.song.artist;
    this.dom.revealTrackYear.textContent = details.year || roundData.song.year;

    // Statistiche Round
    this.dom.revealStatAttempts.textContent = roundData.guessed ? `${roundData.attemptsUsed}/6` : 'Fallito';
    this.dom.revealStatTime.textContent = roundData.timeUsed;
    this.dom.revealStatPoints.textContent = `+${roundData.points}`;

    // Testo bottone bottom
    const totalCount = this.totalSongsInGame || TOTAL_SONGS_PER_GAME;
    const isLastSong = this.currentSongIndex >= totalCount - 1;
    this.dom.btnNextLabel.textContent = isLastSong ? "Vedi Risultati 🏆" : "Prossima Canzone";
  }

  handleReplayFullTap() {
    if (!this.currentSongData || !this.currentSongData.previewUrl) return;

    this.audioEngine.toggleFullPlayback(this.currentSongData.previewUrl, (isPlaying) => {
      this.dom.btnReplayFull.innerHTML = isPlaying 
        ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.5"></rect><rect x="14" y="4" width="4" height="16" rx="1.5"></rect></svg>`
        : `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
    });
  }

  handleNextSongTap() {
    if (this.nextLocked) return;
    this.nextLocked = true;
    setTimeout(() => { this.nextLocked = false; }, 600);
    this.audioEngine.stopPlayback();
    const totalCount = this.totalSongsInGame || TOTAL_SONGS_PER_GAME;
    const isLastSong = this.currentSongIndex >= totalCount - 1;

    if (isLastSong) {
      const tied = this.gameMode === 'duo' && this.duoState.scoreA === this.duoState.scoreB;
      const reserves = (this.reservePool || []).filter(t => !this.playlist.some(p => Core.trackKey(p) === Core.trackKey(t)));
      if (tied && this.tiebreakExtensions < 3 && reserves.length >= 2) {
        // Spareggio equo: una canzone in più per ciascuno.
        this.tiebreakExtensions++;
        this.playlist.push(reserves[0], reserves[1]);
        this.reservePool = this.reservePool.filter(t => ![reserves[0], reserves[1]].some(r => Core.trackKey(r) === Core.trackKey(t)));
        this.totalSongsInGame += 2;
        this.currentSongIndex++;
        const nextPlayer = this.getCurrentPlayer();
        this.dom.modalNextPlayerName.textContent = nextPlayer === 'player-a' ? this.playerNames.a : this.playerNames.b;
        this.showScreen('game');
        this.dom.modalPassPlay.classList.remove('hidden');
        return;
      }
      this.showFinalResults();
      return;
    }

    this.currentSongIndex++;
    if (this.gameMode === 'duo') {
      const nextPlayer = this.getCurrentPlayer();
      this.dom.modalNextPlayerName.textContent = nextPlayer === 'player-a' ? this.playerNames.a : this.playerNames.b;
      this.showScreen('game');
      this.dom.modalPassPlay.classList.remove('hidden');
    } else {
      this.setupTurnUI();
      this.loadActiveSong();
      this.showScreen('game');
    }
  }

  // ==========================================================================
  // SCHERMATA 4: RISULTATI FINALI
  // ==========================================================================
  showFinalResults() {
    this.recordCompletedGame();
    this.showScreen('results');
    this.dom.recapBoxTitle.textContent = `Riepilogo ${this.history.length} Canzoni`;
    this.dom.btnReplayLabel.textContent = this.gameMode === 'duo'
      ? 'Rivincita'
      : this.gameKind === 'daily' ? 'Rigioca sfida (non conta)'
      : this.gameKind === 'challenge' ? 'Rivincita: nuove canzoni'
      : 'Rigioca questa Categoria';
    this.dom.btnShareResult.classList.remove('hidden');
    if (this.dom.scoreHeroMax) {
      const baseMax = (this.difficulty === 'hard' && this.gameKind !== 'daily' ? 120 : 100) * (this.history.length || 10);
      this.dom.scoreHeroMax.textContent = `su ${baseMax} punti base + bonus serie`;
    }
    const canChallenge = this.gameMode === 'solo' && this.gameKind !== 'daily' && this.gameKind !== 'challenge';
    this.dom.btnChallengeFriend.classList.toggle('hidden', !canChallenge);
    if (canChallenge) {
      this.dom.btnChallengeFriend.querySelector('span').textContent = this.creatingAsyncChallenge
        ? 'Crea la sfida e mandala a un amico'
        : 'Sfida un amico con queste canzoni';
    }
    this.dom.btnChallengeRematch.classList.toggle('hidden', this.gameKind !== 'challenge');
    if (this.gameKind === 'challenge' && this.activeChallenge) {
      this.renderChallengeResultBox();
    } else if (this.dom.challengeResultBox) {
      this.dom.challengeResultBox.classList.add('hidden');
    }

    const totalCount = this.totalSongsInGame || TOTAL_SONGS_PER_GAME;

    if (this.gameMode === 'solo') {
      this.dom.resultsSoloView.classList.remove('hidden');
      this.dom.resultsDuoView.classList.add('hidden');

      const totalGuessed = this.history.filter(h => h.guessed).length;
      const accuracyPct = Math.round((totalGuessed / (totalCount || 1)) * 100);

      this.dom.finalSoloScore.textContent = this.soloScore;
      this.dom.finalGuessedCount.textContent = `${totalGuessed}/${totalCount}`;
      this.dom.finalAccuracyPct.textContent = `${accuracyPct}%`;
      
      // Calcolo tempo medio
      const totalSeconds = this.history.reduce((acc, h) => {
        const val = parseFloat(h.timeUsed.replace('s', '')) || 0;
        return acc + val;
      }, 0);
      const avgTime = (totalSeconds / (totalCount || 1)).toFixed(1);
      this.dom.finalAvgTime.textContent = `${avgTime}s`;

    } else {
      // Modalità 1 vs 1 Locale
      this.dom.resultsSoloView.classList.add('hidden');
      this.dom.resultsDuoView.classList.remove('hidden');

      const ptsA = this.duoState.scoreA;
      const ptsB = this.duoState.scoreB;
      const guessedA = this.duoState.historyA.filter(h => h.guessed).length;
      const guessedB = this.duoState.historyB.filter(h => h.guessed).length;

      const songsA = Math.ceil(totalCount / 2);
      const songsB = Math.floor(totalCount / 2);

      this.dom.finalNamePlayerA.textContent = this.playerNames.a;
      this.dom.finalNamePlayerB.textContent = this.playerNames.b;
      this.dom.finalPtsPlayerA.textContent = `${ptsA} pt`;
      this.dom.finalGuessedPlayerA.textContent = `${guessedA}/${songsA} Indovinate`;

      this.dom.finalPtsPlayerB.textContent = `${ptsB} pt`;
      this.dom.finalGuessedPlayerB.textContent = `${guessedB}/${songsB} Indovinate`;

      this.dom.cardPlayerAFinal.classList.remove('is-winner');
      this.dom.cardPlayerBFinal.classList.remove('is-winner');

      if (ptsA > ptsB) {
        this.dom.winnerName.textContent = `🏆 Vince ${this.playerNames.a}!`;
        this.dom.winnerDetail.textContent = `Con un distacco di ${ptsA - ptsB} punti`;
        this.dom.cardPlayerAFinal.classList.add('is-winner');
      } else if (ptsB > ptsA) {
        this.dom.winnerName.textContent = `🏆 Vince ${this.playerNames.b}!`;
        this.dom.winnerDetail.textContent = `Con un distacco di ${ptsB - ptsA} punti`;
        this.dom.cardPlayerBFinal.classList.add('is-winner');
      } else {
        this.dom.winnerName.textContent = "🤝 Incredibile Pareggio!";
        this.dom.winnerDetail.textContent = "Stesso identico punteggio per entrambi i giocatori";
      }
    }

    // Renderizza la lista delle 10 canzoni
    this.renderSongsRecapList();
  }

  recordCompletedGame() {
    if (this.gameKind === 'daily' && !this.dailyScored) { this.resultRecorded = true; return; }
    if (this.resultRecorded || !this.history.length) return;
    this.resultRecorded = true;
    const total = this.history.length;
    const guessed = this.history.filter(h => h.guessed).length;
    const firstTry = this.history.filter(h => h.guessed && h.attemptsUsed === 1).length;
    const difficulty = this.gameKind === 'daily' ? 'normal' : this.difficulty;
    const playerName = this.profile.name || 'Giocatore';
    const now = new Date().toISOString();
    const clientResultId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    // Statistiche profilo: in 1v1 contano le canzoni giocate da entrambi.
    this.stats.games = (this.stats.games || 0) + 1;
    this.stats.songs = (this.stats.songs || 0) + total;
    this.stats.guessed = (this.stats.guessed || 0) + guessed;
    this.stats.firstTry = (this.stats.firstTry || 0) + firstTry;
    this.history.forEach(h => {
      const artist = h.song.artist || 'Artista sconosciuto';
      const entry = this.stats.artistStats[artist] || { played: 0, guessed: 0, points: 0 };
      entry.played++;
      if (h.guessed) entry.guessed++;
      entry.points += h.points || 0;
      this.stats.artistStats[artist] = entry;
    });

    if (this.gameMode === 'solo') {
      this.stats.totalPoints = (this.stats.totalPoints || 0) + this.soloScore;
      this.stats.bestScore = Math.max(this.stats.bestScore || 0, this.soloScore);
      const onlineMode = this.gameKind === 'daily' ? 'daily'
        : this.gameKind === 'artist' ? 'artist'
        : this.gameKind === 'challenge' ? 'challenge' : 'solo';
      const payload = Core.buildResultPayload({
        clientResultId,
        mode: onlineMode,
        scope: this.gameKind === 'daily' ? 'daily' : 'personal',
        playerName,
        score: this.soloScore,
        guessed,
        total,
        difficulty,
        categoryId: this.selectedCategory.id,
        categoryName: this.selectedCategory.name,
        dateKey: this.gameKind === 'daily' ? this.dailyDateKey : null,
        createdAt: now
      });
      if (this.gameKind === 'daily' && this.dailyScored) {
        const streak = Core.nextDailyStreak(this.stats, this.dailyDateKey);
        this.stats.dailyStreak = streak;
        this.stats.bestDailyStreak = Math.max(this.stats.bestDailyStreak || 0, streak);
        this.stats.lastDailyDate = this.dailyDateKey;
        this.dailyResults[this.dailyDateKey] = {
          ...payload,
          history: this.history.map(h => ({ guessed: h.guessed, attemptsUsed: h.attemptsUsed, points: h.points }))
        };
        this.leaderboard.daily = [payload, ...(this.leaderboard.daily || []).filter(e => e.dateKey !== this.dailyDateKey)].slice(0, 60);
        this.saveJSON(STORAGE_KEYS.dailyResults, this.dailyResults);
      } else if (this.gameKind !== 'daily') {
        this.leaderboard.personal = [payload, ...(this.leaderboard.personal || [])].slice(0, 60);
      }
      // Risultato online (silenzioso se backend non raggiungibile).
      // Giornaliera: solo il tentativo che conta.
      if (window.SGBackend && (this.gameKind !== 'daily' || this.dailyScored)) {
        const dateKey = this.todayKey();
        window.SGBackend.submitResult({
          mode: onlineMode,
          categoryId: this.selectedCategory.id,
          categoryName: this.selectedCategory.name,
          difficulty,
          score: this.soloScore,
          guessed,
          total,
          playerName,
          dateKey,
          weekKey: window.SGBackend.weekKeyOf(dateKey),
          challengeId: this.gameKind === 'challenge' && this.activeChallenge ? this.activeChallenge.id : null
        });
        if (this.gameKind === 'challenge' && this.activeChallenge) {
          window.SGBackend.submitChallengeEntry(this.activeChallenge.id, {
            playerName, score: this.soloScore, guessed, total
          }).then(() => this.renderChallengeResultBox());
        }
      }
    } else {
      const guessedA = this.duoState.historyA.filter(h => h.guessed).length;
      const guessedB = this.duoState.historyB.filter(h => h.guessed).length;
      this.leaderboard.duoMatches = [{
        clientResultId,
        mode: 'duo-local',
        playerA: this.playerNames.a,
        playerB: this.playerNames.b,
        scoreA: this.duoState.scoreA,
        scoreB: this.duoState.scoreB,
        guessedA,
        guessedB,
        total,
        difficulty,
        categoryId: this.selectedCategory.id,
        categoryName: this.selectedCategory.name,
        createdAt: now,
        // Predisposizione online: stessa forma che invierà la stanza 1v1.
        onlinePayload: Core.buildResultPayload({
          clientResultId,
          mode: 'duo-local',
          scope: 'friends',
          playerName: this.playerNames.a,
          score: this.duoState.scoreA,
          guessed: guessedA,
          total: this.duoState.historyA.length,
          difficulty,
          categoryId: this.selectedCategory.id,
          categoryName: this.selectedCategory.name,
          createdAt: now
        })
      }, ...(this.leaderboard.duoMatches || [])].slice(0, 60);
    }

    this.saveJSON(STORAGE_KEYS.stats, this.stats);
    this.saveJSON(STORAGE_KEYS.leaderboard, this.leaderboard);
    this.refreshDailyCard();
    this.renderProfile();
    this.maybeAskFirstName();
    this.renderLeaderboard();
  }

  dailySharePayload() {
    const today = this.dailyDateKey || this.todayKey();
    const saved = this.dailyResults[today];
    const history = this.gameKind === 'daily' && this.history.length
      ? this.history
      : (saved?.history || []);
    const score = this.gameKind === 'daily' && this.history.length ? this.soloScore : (saved?.score || 0);
    return Core.dailyShareText({
      dateLabel: this.dateLabel(today),
      score,
      maxScore: null,
      history,
      url: location.href.split('#')[0]
    });
  }

  async shareText(text) {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'SpotiGuess', text });
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }

  // Foto risultato: giornaliera anti-spoiler (niente titoli), altre modalità con riepilogo.
  resultImageData() {
    const diffLabel = { easy: 'Facile', normal: 'Normale', hard: 'Difficile' }[this.difficulty] || 'Normale';
    if (this.gameMode === 'duo') {
      const ptsA = this.duoState.scoreA, ptsB = this.duoState.scoreB;
      return {
        kind: 'duo', title: '1 vs 1 Locale',
        subtitle: `${this.selectedCategory.name} · ${diffLabel}`,
        headline: ptsA === ptsB ? 'Pareggio!' : `Vince ${ptsA > ptsB ? this.playerNames.a : this.playerNames.b}!`,
        players: [
          { name: this.playerNames.a, score: ptsA, guessed: this.duoState.historyA.filter(h => h.guessed).length, total: this.duoState.historyA.length, color: '#22c55e' },
          { name: this.playerNames.b, score: ptsB, guessed: this.duoState.historyB.filter(h => h.guessed).length, total: this.duoState.historyB.length, color: '#a855f7' }
        ],
        history: this.history
      };
    }
    if (this.gameKind === 'daily') {
      const today = this.dailyDateKey || this.todayKey();
      const saved = this.dailyResults[today];
      const current = this.history.length && this.dailyDateKey === today;
      const history = current ? this.history : (saved?.history || []);
      return {
        kind: 'daily', title: 'Sfida giornaliera', subtitle: this.dateLabel(today),
        score: current ? this.soloScore : (saved?.score || 0), maxScore: null,
        guessed: history.filter(h => h.guessed).length, total: history.length || 10,
        streak: this.stats.dailyStreak || 0, history
      };
    }
    const total = this.history.length;
    const guessed = this.history.filter(h => h.guessed).length;
    if (this.gameKind === 'challenge' && this.activeChallenge) {
      const c = this.activeChallenge;
      const myName = this.profile.name || 'Tu';
      return {
        kind: 'duo', title: 'Sfida asincrona',
        subtitle: `${c.categoryName || this.selectedCategory.name} · ${diffLabel}`,
        headline: this.soloScore > c.creatorScore ? `Vince ${myName}!`
          : this.soloScore < c.creatorScore ? `Vince ${c.creatorName || 'il creatore'}!` : 'Pareggio!',
        players: [
          { name: myName, score: this.soloScore, guessed, total, color: '#22c55e' },
          { name: c.creatorName || 'Creatore', score: c.creatorScore, guessed: c.creatorGuessed || 0, total: (c.songs || []).length || total, color: '#a855f7' }
        ],
        history: this.history
      };
    }
    return {
      kind: 'solo',
      title: this.gameKind === 'artist' && this.selectedArtist ? `Modalità Artista` : this.selectedCategory.name,
      subtitle: `${this.gameKind === 'artist' && this.selectedArtist ? this.selectedArtist + ' · ' : ''}${diffLabel}`,
      score: this.soloScore, guessed, total, history: this.history
    };
  }

  drawResultImage(data) {
    const W = 1080, H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const rr = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };
    const fit = (text, maxW) => {
      let t = String(text || '');
      while (t.length > 4 && ctx.measureText(t).width > maxW) t = t.slice(0, -2);
      return t === String(text || '') ? t : t.trim() + '…';
    };
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#07130c'); grad.addColorStop(0.55, '#0b1f14'); grad.addColorStop(1, '#12261a');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(34,197,94,0.16)';
    ctx.beginPath(); ctx.arc(940, 90, 300, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(60, 1280, 260, 0, Math.PI * 2); ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#22c55e';
    ctx.font = '900 64px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillText('SpotiGuess', W / 2, 118);
    ctx.fillStyle = '#ffffff';
    ctx.font = '850 76px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillText(fit(data.title, 940), W / 2, 228);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '600 42px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillText(fit(data.subtitle, 940), W / 2, 292);

    if (data.kind === 'duo') {
      ctx.fillStyle = '#facc15';
      ctx.font = '900 72px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText(fit(data.headline, 940), W / 2, 420);
      data.players.forEach((p, i) => {
        const x = 80 + i * 480;
        ctx.fillStyle = 'rgba(255,255,255,0.08)'; rr(x, 510, 440, 540, 44); ctx.fill();
        ctx.strokeStyle = p.color; ctx.lineWidth = 5; rr(x, 510, 440, 540, 44); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 52px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(fit(p.name, 380), x + 220, 640);
        ctx.fillStyle = p.color;
        ctx.font = '900 130px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(String(p.score), x + 220, 830);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = '650 42px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(`${p.guessed}/${p.total} indovinate`, x + 220, 945);
      });
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 210px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText(String(data.score), W / 2, 540);
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = '700 46px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText(data.maxScore ? `punti su ${data.maxScore}` : 'punti', W / 2, 610);
      ctx.fillStyle = '#22c55e';
      ctx.font = '850 56px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText(`${data.guessed}/${data.total} indovinate`, W / 2, 700);
      if (data.kind === 'daily' && data.streak > 1) {
        ctx.fillStyle = '#facc15';
        ctx.font = '750 44px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(`Serie giornaliera: ${data.streak} giorni`, W / 2, 768);
      }
    }

    if (data.kind === 'daily') {
      // Solo quadratini colorati: nessun titolo, niente spoiler per chi deve ancora giocare.
      const colors = ['#16a34a', '#22c55e', '#4ade80', '#facc15', '#fb923c', '#f87171'];
      const cell = 128, gap = 22, cols = 5;
      const startX = (W - (cols * cell + (cols - 1) * gap)) / 2;
      const startY = data.streak > 1 ? 830 : 790;
      data.history.slice(0, 10).forEach((h, i) => {
        const x = startX + (i % cols) * (cell + gap);
        const y = startY + Math.floor(i / cols) * (cell + gap);
        ctx.fillStyle = h.guessed ? colors[Math.min(5, (h.attemptsUsed || 1) - 1)] : 'rgba(255,255,255,0.14)';
        rr(x, y, cell, cell, 28); ctx.fill();
        ctx.fillStyle = h.guessed && (h.attemptsUsed || 1) >= 4 ? '#1a1205' : '#ffffff';
        ctx.font = '900 48px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(h.guessed ? String(h.points) : '✕', x + cell / 2, y + cell / 2 + 17);
      });
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '600 36px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText('Stesse canzoni per tutti, oggi. Tocca a te!', W / 2, startY + 2 * cell + gap + 70);
    } else if (data.kind === 'solo') {
      ctx.textAlign = 'left';
      let y = 782;
      data.history.slice(0, 10).forEach(h => {
        ctx.fillStyle = h.guessed ? '#22c55e' : 'rgba(255,255,255,0.35)';
        ctx.font = '900 40px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(h.guessed ? '✓' : '✕', 90, y);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 40px -apple-system, Helvetica, Arial, sans-serif';
        ctx.fillText(fit(`${h.song.title} — ${h.song.artist}`, 690), 150, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillText(h.guessed ? `+${h.points}` : '0', 990, y);
        ctx.textAlign = 'left';
        y += 48;
      });
      ctx.textAlign = 'center';
    }

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '650 38px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillText('domcol05.github.io/SpotiGuess', W / 2, H - 56);
    return canvas;
  }

  async shareResultImage() {
    const data = this.resultImageData();
    const canvas = this.drawResultImage(data);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) { if (data.kind === 'daily') this.shareText(this.dailySharePayload()); return; }
    const file = new File([blob], 'spotiguess-risultato.png', { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] }); // solo foto, nessuna descrizione
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'spotiguess-risultato.png'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  shareDailyResult() {
    this.shareResultImage();
  }

  shareCurrentResult() {
    this.shareResultImage();
  }

  renderSongsRecapList() {
    this.dom.recapSongsList.innerHTML = '';

    this.history.forEach((h, idx) => {
      const row = document.createElement('div');
      row.className = 'recap-item-row';

      const statusIcon = h.guessed 
        ? `<div class="recap-status-icon success">✓</div>` 
        : `<div class="recap-status-icon fail">✕</div>`;

      const playerTag = this.gameMode === 'duo'
        ? `<span style="font-size: 0.68rem; font-weight: 700; color: ${h.player === 'player-a' ? 'var(--player-a-color)' : 'var(--player-b-color)'}">[${this.escapeHTML(h.player === 'player-a' ? this.playerNames.a : this.playerNames.b)}] </span>`
        : '';

      row.innerHTML = `
        <div class="recap-track-desc">
          ${statusIcon}
          <span class="recap-track-text">${playerTag}${idx + 1}. ${this.escapeHTML(h.song.title)} - ${this.escapeHTML(h.song.artist)}</span>
        </div>
        <div class="recap-track-pts">${h.guessed ? `+${h.points} pt${h.attemptsUsed > 1 ? ` · ${h.attemptsUsed} tentativi` : ''}` : '0 pt'}</div>
      `;

      this.dom.recapSongsList.appendChild(row);
    });
  }

  // ==========================================================================
  // HELPERS
  // ==========================================================================
  shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  escapeHTML(str) {
    return (str || '').replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}

// Inizializza l'applicazione al caricamento del DOM
document.addEventListener('DOMContentLoaded', () => {
  window.app = new SpotiGuessApp();
});
