/* Original educational content for Ayubowan Sinhala Studio.
   Units are explicitly defined as readable Sinhala letter/syllable groups. */
window.WORD_EXPRESS_DATA = {
  stations: [
    {name:"Colombo", si:"කොළඹ", theme:"Everyday things", scene:0, words:[
      ["ගෙය","House",["ගෙ","ය"],8,"මේ මගේ ගෙයයි.","This is my house."],
      ["පොත","Book",["පො","ත"],9,"මම පොත කියවමි.","I read a book."],
      ["කෝප්පය","Cup",["කෝ","ප්","ප","ය"],11,"මේ රතු කෝප්පයකි.","This is a red cup."],
      ["පැන්සල","Pencil",["පැ","න්","ස","ල"],16,"මම පැන්සලෙන් ලියමි.","I write with a pencil."],
      ["කුඩය","Umbrella",["කු","ඩ","ය"],19,"මේ මගේ කුඩයයි.","This is my umbrella."]]},
    {name:"Kandy", si:"මහනුවර", theme:"Animal friends", scene:1, words:[
      ["අලියා","Elephant",["අ","ලි","යා"],6,"අලියා වතුර බොයි.","The elephant drinks water."],
      ["කුරුල්ලා","Bird",["කු","රු","ල්","ලා"],7,"කුරුල්ලා අහසේ පියාඹයි.","The bird flies in the sky."],
      ["හාවා","Rabbit",["හා","වා"],20,"හාවා තණකොළ කයි.","The rabbit eats grass."],
      ["බල්ලා","Dog",["බ","ල්","ලා"],21,"බල්ලා වේගයෙන් දුවයි.","The dog runs fast."],
      ["පූසා","Cat",["පූ","සා"],22,"පූසා කිරි බොයි.","The cat drinks milk."]]},
    {name:"Nanu Oya", si:"නානු ඔය", theme:"Nature & flowers", scene:2, words:[
      ["ගස","Tree",["ග","ස"],24,"ගස උසට වැඩෙයි.","The tree grows tall."],
      ["ඉර","Sun",["ඉ","ර"],25,"ඉර පායා ඇත.","The sun has risen."],
      ["වැස්ස","Rain",["වැ","ස්","ස"],26,"අද වැස්ස වහිනවා.","It is raining today."],
      ["නෙළුම","Lotus",["නෙ","ළු","ම"],27,"නෙළුම දියේ පිපෙයි.","The lotus blooms in the water."],
      ["මල","Flower",["ම","ල"],4,"මල ලස්සනට පිපෙයි.","The flower blooms beautifully."]]},
    {name:"Ella", si:"ඇල්ල", theme:"Fruit delivery", scene:3, words:[
      ["අඹ","Mango",["අ","ඹ"],0,"මම අඹ කන්න කැමතියි.","I like to eat mangoes."],
      ["කෙසෙල්","Banana",["කෙ","සෙ","ල්"],1,"කෙසෙල් ගෙඩිය කහ පාටයි.","The banana is yellow."],
      ["දොඩම්","Orange",["දො","ඩ","ම්"],2,"දොඩම් රසයි.","Oranges are tasty."],
      ["පේර","Guava",["පේ","ර"],3,"ගසේ පේර තිබේ.","There are guavas on the tree."],
      ["අන්නාසි","Pineapple",["අ","න්","නා","සි"],13,"අන්නාසි පැණි රසයි.","Pineapples are sweet."]]},
    {name:"Galle", si:"ගාල්ල", theme:"Ocean adventure", scene:4, words:[
      ["ඔරුව","Boat",["ඔ","රු","ව"],10,"ඔරුව මුහුදේ පාවෙයි.","The boat floats on the sea."],
      ["මාළුවා","Fish",["මා","ළු","වා"],15,"මාළුවා දියේ පීනයි.","The fish swims in the water."],
      ["කකුළුවා","Crab",["ක","කු","ළු","වා"],29,"කකුළුවා වැල්ලේ ඇවිදියි.","The crab walks on the sand."],
      ["කැස්බෑවා","Turtle",["කැ","ස්","බෑ","වා"],23,"කැස්බෑවා මුහුදේ පීනයි.","The turtle swims in the sea."],
      ["සිප්පිය","Seashell",["සි","ප්","පි","ය"],28,"සිප්පිය වැල්ලේ තිබේ.","The seashell is on the sand."]]},
    {name:"Anuradhapura", si:"අනුරාධපුරය", theme:"Village life & heritage", scene:5, words:[
      ["දාගැබ","Stupa",["දා","ගැ","බ"],31,"මේ දාගැබකි.","This is a stupa."],
      ["පොල්","Coconut",["පො","ල්"],14,"පොල් ගස උසයි.","The coconut tree is tall."],
      ["අරලිය","Frangipani",["අ","ර","ලි","ය"],5,"අරලිය මල් සුවඳයි.","Frangipani flowers are fragrant."],
      ["පුටුව","Chair",["පු","ටු","ව"],18,"මම පුටුවේ වාඩි වෙමි.","I sit on the chair."],
      ["බෝලය","Ball",["බෝ","ල","ය"],17,"ළමයා බෝලයෙන් සෙල්ලම් කරයි.","The child plays with a ball."]]}
  ],
  modes:[
    {id:"builder",name:"Word Builder",age:"5–7",desc:"Build a Sinhala word",icon:"blocks"},
    {id:"master",name:"Sentence Builder",age:"8–10",desc:"Build a complete sentence",icon:"flag"}
  ],
  decoys:["ක","ග","ම","ර","ල","ස","ද","න","ප","බ","අ","ඉ","උ","ඔ","කෙ","ගෙ","පො","තා","වා","දැ","මි","ලා","මු","ය","ටු","පේ","නි","කු","සු","කූ","වැ","බෑ","හ","ලි","ඩ","සෙ","ප්","න්","ල්","ස්","ම්"],
  engines:[
    {id:"original",name:"Forest Express",cost:0,filter:"none"},
    {id:"ruby",name:"Ruby Rocket",cost:40,filter:"hue-rotate(244deg) saturate(1.18)"},
    {id:"ocean",name:"Ocean Flyer",cost:65,filter:"hue-rotate(66deg) saturate(1.2)"},
    {id:"gold",name:"Golden Runner",cost:100,filter:"hue-rotate(315deg) saturate(1.35) brightness(1.08)"}
  ]
};
