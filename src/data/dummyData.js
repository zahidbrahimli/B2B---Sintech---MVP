const dummyData = {
  categories: [
    {
      name: 'Döner Çeşitleri',
      items: [
        {
          id: 1,
          name: 'Et Döner Dürüm',
          description: 'Lavaş arasında enfes yaprak et döner, domates, soğan ve özel sos.',
          price: 150.00,
          image: 'https://img.freepik.com/free-photo/delicious-wrap-with-fresh-ingredients_23-2150954845.jpg',
          ingredients: ['Yaprak Et Döner', 'Lavaş', 'Domates', 'Soğan', 'Özel Sos'],
          comments: [
            { user: 'Ali V.', comment: 'Çok lezzetliydi, kesinlikle tavsiye ederim!', rating: 5 },
            { user: 'Zeynep K.', comment: 'Porsiyonu doyurucuydu, teşekkürler.', rating: 4 },
          ]
        },
        {
          id: 2,
          name: 'Tavuk Döner Sandviç',
          description: 'Sıcak sandviç ekmeği arasında tavuk döner, marul ve turşu.',
          price: 120.00,
          image: 'https://img.freepik.com/free-photo/doner-kebab-sandwich-with-chicken-vegetables-white-background_123827-21794.jpg',
          ingredients: ['Tavuk Döner', 'Sandviç Ekmeği', 'Marul', 'Turşu', 'Mayonez'],
          comments: [
            { user: 'Mehmet Y.', comment: 'Hızlı ve sıcak geldi.', rating: 5 },
          ]
        },
        {
          id: 3,
          name: 'İskender Kebap',
          description: 'Pide üzerinde et döner, tereyağı, domates sosu ve yoğurt.',
          price: 220.00,
          image: 'https://img.freepik.com/free-photo/traditional-turkish-iskender-kebab-with-yogurt-tomato-sauce_123827-22923.jpg',
          ingredients: ['Et Döner', 'Pide', 'Tereyağı', 'Domates Sosu', 'Yoğurt'],
          comments: [
            { user: 'Ayşe F.', comment: 'Sosuna bayıldım!', rating: 5 },
            { user: 'Can B.', comment: 'Biraz daha et olabilirdi.', rating: 3 },
          ]
        }
      ]
    },
    {
      name: 'Pide Çeşitleri',
      items: [
        {
          id: 4,
          name: 'Kıymalı Pide',
          description: 'İnce hamur üzerine kıyma, domates ve biber harcı.',
          price: 180.00,
          image: 'https://img.freepik.com/free-photo/turkish-pide-with-minced-meat-ground-beef-pide-with-ground-meat_141793-1933.jpg',
          ingredients: ['Kıyma', 'Domates', 'Biber', 'Maydanoz', 'Hamur'],
          comments: [
            { user: 'Fatma S.', comment: 'Hamuru çıtır çıtırdı.', rating: 5 },
          ]
        },
        {
          id: 5,
          name: 'Kuşbaşılı Pide',
          description: 'Kuşbaşı et, domates ve biber ile hazırlanan klasik lezzet.',
          price: 200.00,
          image: 'https://img.freepik.com/free-photo/turkish-pide-with-cubed-meat-kusbasili-pide_141793-1930.jpg',
          ingredients: ['Kuşbaşı Et', 'Domates', 'Biber', 'Hamur'],
          comments: []
        }
      ]
    },
    {
      name: 'Tatlılar ve İçecekler',
      items: [
        {
          id: 6,
          name: 'Künefe',
          description: 'Sıcak şerbetli, peynirli ve tel kadayıflı tatlı.',
          price: 100.00,
          image: 'https://img.freepik.com/free-photo/turkish-dessert-kunefe-kunafa-kadayif-pistachio-powder-cheese-hot-eaten-sweet_141793-1868.jpg',
          ingredients: ['Tel Kadayıf', 'Tuzsuz Peynir', 'Tereyağı', 'Şerbet'],
          comments: [
            { user: 'Emre G.', comment: 'Yemekten sonra harika gitti.', rating: 5 },
          ]
        },
        {
          id: 7,
          name: 'Ayran',
          description: 'Serinletici ve ferahlatıcı milli içeceğimiz.',
          price: 30.00,
          image: 'https://img.freepik.com/free-photo/glass-ayran-with-dill-cucumber-slices-table_114579-3226.jpg',
          ingredients: ['Yoğurt', 'Su', 'Tuz'],
          comments: []
        }
      ]
    }
  ]
};

export default dummyData;
