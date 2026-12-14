// Добірка сформована з локальних аудіофайлів; порядок відповідає номерам у назвах.
const items = [
  ['Gangnam Style','PSY','Psy 6 (Six Rules), Part 1','01.mp3'],
  ['Who Let The Dogs Out','Baha Men','Who Let the Dogs Out','02.mp3'],
  ['Pedro','Jaxomy, Agatino Romero & Raffaella Carrà','Pedro','03.mp3'],
  ["Man’s Not Hot",'Big Shaq','Man’s Not Hot','04.mp3'],
  ['Musica','Fly Project','Musica','05.mp3'],
  ['Get Low','Lil Jon & The East Side Boyz','Kings of Crunk','06.mp3'],
  ['Вигл вигл вигл','Вигл вигл вигл','Танцювальні хіти','07.mp3'],
  ['Sexy And I Know It','LMFAO','Sorry for Party Rocking','08.mp3'],
  ['Without Me','Eminem','The Eminem Show','09.mp3'],
  ['We No Speak Americano','Yolanda Be Cool & DCUP','Ladies & Mentalmen','10.mp3'],
  ['Zombie','The Cranberries','No Need to Argue','11.mp3'],
  ['Right Now (Na Na Na)','Akon','Freedom','12.mp3'],
  ['Pump It','The Black Eyed Peas','Monkey Business','13.mp3'],
  ['Gasolina','Daddy Yankee','Barrio Fino','14.mp3'],
  ['Gasolina (дует)','Daddy Yankee','Barrio Fino — дует','15.mp3'],
  ['Shots','LMFAO ft. Lil Jon','Sorry for Party Rocking','16.mp3'],
  ['Baby','Justin Bieber ft. Ludacris','My World 2.0','17.mp3'],
  ['Dame Un Grrr','Kate Linn','Dame Un Grrr','18.mp3'],
  ['Go','The Chemical Brothers','Born in the Echoes','19.m4a'],
  ['Mundian To Bach Ke','Panjabi MC','Legalised','20.mp3'],
]
export const tracks = items.map(([title, artist, album, file], i) => ({
  id: i + 1, title, artist, album, duration: 0,
  cover: `https://picsum.photos/seed/wave-${i + 1}/300`, src: `/tracks/${file}`,
}))
