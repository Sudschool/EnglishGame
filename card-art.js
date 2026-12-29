// Shared picture cards. Keys match the existing vocabulary in each game.
function cardArt(key) {
  const ink='#282032', white='#fffefa', gold='#ffca25', red='#ff5043', blue='#3dbcf7', leaf='#91d143', pink='#ff9fae', tan='#ce8344', grey='#97a6bc';
  const path=(d,f='none')=>'<path fill="'+f+'" d="'+d+'"/>';
  const oval=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>';
  const box=(x,y,w,h,f,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const dot=(x,y,r,f=ink)=>oval(x,y,r,r,f);
  const eye=(x,y)=>oval(x,y,4,6,ink)+dot(x-1,y-2,1.6,white);
  const eyes=eye(37,50)+eye(63,50);
  const smile=path('M40 66Q50 78 60 66');
  const nose=oval(50,66,17,11,'#ffe2b1')+oval(50,61,6,4,ink)+path('M50 64v6');
  const head=(f,ears='',mouth=nose)=>ears+oval(50,55,36,32,f)+eyes+mouth;
  const ears=f=>dot(23,27,13,f)+dot(77,27,13,f);
  const beak=path('M31 63Q50 51 69 63Q50 84 31 63Z','#ff9322');
  const wheels=dot(26,79,11,ink)+dot(26,79,5,white)+dot(74,79,11,ink)+dot(74,79,5,white);
  const face=(hair,style='',extra='')=>oval(50,52,36,39,'#ffdbb1')+eyes+smile+path(style||'M14 44Q4 5 49 9Q94 5 86 44L65 25Q45 40 28 30Z',hair)+extra;
  const glasses=dot(36,51,11,'none')+dot(64,51,11,'none')+path('M47 51H53');
  const mood=(mouth,gaze=eyes,f=gold)=>dot(50,50,43,f)+gaze+mouth;
  const asleep=path('M25 47Q33 58 41 47M59 47Q67 58 75 47');
  const petal=(f,r)=>Array.from({length:6},(_,i)=>'<g transform="rotate('+60*i+' 50 50)">'+oval(50,50-r,r*.58,r,f)+'</g>').join('');
  const bowl=path('M7 50H93Q86 90 50 90T7 50Z',blue)+path('M18 68H82');
  const cards={
    '👴':()=>face(grey,'M14 44Q5 13 35 13Q34 32 14 44M86 44Q95 13 65 13Q66 32 86 44',glasses+path('M50 64Q31 57 29 74Q44 77 50 69Q56 77 71 74Q69 57 50 64Z',white)),
    '👵':()=>dot(50,17,15,grey)+face(grey,'',glasses),
    '👨':()=>face('#733f29','',path('M50 63Q36 54 30 69L50 66L70 69Q64 54 50 63Z','#733f29')),
    '👩':()=>box(8,18,84,74,tan,28)+face(tan,'M14 51Q1 4 50 7Q93 3 87 51Q68 46 60 23Q39 45 14 51Z',dot(15,68,5,gold)+dot(85,68,5,gold)),
    '👦':()=>face(tan,'M14 45L6 15L26 20L31 3L51 14L70 5L68 13Q92 15 86 44L65 28L43 36L40 27Z'),
    '👧':()=>ears(tan)+face(tan,'',path('M62 8L88 25V5L62 22Z',red)),
    '😊':()=>mood(path('M29 60Q50 71 71 60Q50 96 29 60Z',red),path('M23 44Q32 27 41 44M59 44Q68 27 77 44')),
    '😢':()=>mood(path('M36 76Q50 60 64 76M27 35L41 29M59 29L73 35')+path('M27 54Q10 75 27 76Q42 74 27 54Z',blue)),
    '😠':()=>mood(path('M35 76Q50 62 65 76M22 31L44 42M56 42L78 31'),eyes,'#ff7349'),
    '😋':()=>mood(smile+path('M50 71Q64 93 69 68L60 65Z',pink),asleep),
    '🥵':()=>mood(oval(50,66,17,9,ink)+path('M42 66V80Q51 95 58 80V66Z',pink)+path('M79 25Q60 48 79 48Q96 46 79 25Z',blue),asleep,'#ff9360'),
    '😴':()=>mood(oval(49,70,7,9,ink),asleep)+path('M57 30H69L57 41H69M73 6H94L73 24H94'),
    '😱':()=>mood(oval(50,70,10,15,ink),dot(33,40,11,white)+dot(67,40,11,white)+dot(33,40,3)+dot(67,40,3),'#ffd680')+oval(17,69,10,22,'#ffdbb1')+oval(83,69,10,22,'#ffdbb1'),
    '🍬':()=>path('M30 47L8 20V80L30 55M70 47L92 20V80L70 55Z',pink)+dot(50,50,27,red)+path('M29 65L52 24L69 31L42 75Z',white),
    '🍭':()=>path('M45 50H55V95H45Z',white)+dot(50,36,32,pink)+path('M50 36C61 22 69 49 49 50C21 50 26 11 52 13Q83 16 73 52'),
    '🍫':()=>box(21,6,58,88,'#884527')+path('M50 7V50M21 26H79M21 45H79')+path('M17 44L34 51L51 43L69 51L83 44V94H17Z',red)+box(30,61,40,19,gold),
    '🍩':()=>dot(50,50,43,tan)+dot(50,47,38,pink)+dot(50,47,14,white)+path('M25 30L32 33M59 21L65 26M72 60L79 53M35 70L42 74M20 51L26 55'),
    '🧁':()=>path('M16 46H84L73 92H27Z',blue)+path('M35 60L39 84M50 60V84M65 60L61 84')+path('M17 53Q2 40 23 33Q21 17 50 19Q76 16 77 33Q98 40 83 53Z',pink)+dot(50,14,10,red),
    '🌅':()=>dot(50,58,30,gold)+path('M50 5V18M13 18L23 28M87 18L77 28M4 47H13M87 47H96')+path('M5 59H95V86H5Z',blue)+path('M31 68H69M40 77H60'),
    '🥞':()=>oval(50,75,46,15,white)+[66,52,38].map(y=>oval(50,y,36,15,tan)).join('')+oval(50,33,36,15,gold)+box(39,21,22,15,'#fff7ba'),
    '🎒':()=>box(35,6,30,24,white)+box(6,50,88,36,blue)+box(15,16,70,78,red,19)+box(25,52,50,34,gold)+path('M26 63H74M61 64V73')+box(39,28,22,12,white),
    '🍲':()=>bowl+oval(50,50,43,12,gold)+dot(34,51,5,leaf)+dot(61,49,6,red)+path('M31 32Q20 21 31 10M50 32Q39 21 50 10M69 32Q58 21 69 10'),
    '📚':()=>[red,blue,leaf].map((f,i)=>box(8+i%2*12,10+i*27,72,25,f)+box(23+i%2*12,15+i*27,57,15,white)).join(''),
    '🍝':()=>oval(50,52,46,38,white)+oval(50,52,38,29,gold)+path('M20 46Q60 6 75 51T31 62T60 39T50 71')+dot(50,45,15,red)+dot(63,32,7,leaf),
    '❄️':()=>Array.from({length:6},(_,i)=>'<g transform="rotate('+60*i+' 50 50)">'+path('M46 52V31L32 18L38 12L46 20V4H54V20L62 12L68 18L54 31V52Z',blue)+'</g>').join('')+dot(50,50,10,white),
    '⛄':()=>dot(50,66,28,white)+dot(50,32,22,white)+box(24,49,52,10,red)+dot(42,27,3)+dot(58,27,3)+path('M49 33L75 39L49 41Z','#ff8718')+dot(50,69,3)+dot(50,82,3),
    '🧣':()=>path('M26 36H69L87 85L59 93L48 54L33 94L8 84Z',red)+box(14,10,72,36,red,16)+path('M24 18L33 38M43 18L52 38M62 18L71 38M14 73L37 83M56 82L80 73'),
    '🌱':()=>path('M50 86V41Q9 50 6 11Q46 6 50 41Q52 9 94 19Q92 57 50 49Z',leaf)+oval(50,85,38,8,tan),
    '🌦️':()=>dot(65,31,26,gold)+path('M13 63Q-5 38 23 37Q34 7 56 36Q89 32 80 63Z',white)+path('M25 73L19 87M47 73L41 87M69 73L63 87'),
    '🌸':()=>petal(pink,22)+dot(50,50,14,gold),
    '🍓':()=>path('M50 93Q-29 13 50 21Q129 13 50 93Z',red)+path('M18 13L43 20L50 5L59 20L82 13L64 34L52 27L33 35Z',leaf)+path('M33 46V51M52 42V47M69 46V51M51 65V70'),
    '🌻':()=>petal(gold,23)+dot(50,50,20,tan)+dot(44,45,2)+dot(57,47,2)+dot(50,57,2),
    '🎃':()=>box(45,6,12,24,leaf)+oval(50,54,44,36,'#ff8523')+path('M22 50L32 34L42 50ZM58 50L68 34L78 50ZM24 61L40 68L49 62L56 68L76 61Q51 95 24 61Z',ink),
    '🍂':()=>path('M13 10Q69 14 58 62Q10 63 13 10Z',gold)+path('M89 34Q42 36 48 84Q92 88 89 34Z','#ff8523')+path('M25 27L50 56M78 47L38 95'),
    '🎆':()=>box(6,6,88,88,'#493b89',16)+Array.from({length:10},(_,i)=>'<g transform="rotate('+36*i+' 50 50)">'+path('M47 33L43 16L56 16L53 33Z',i%2?gold:pink)+'</g>').join('')+dot(50,50,10,red)+dot(22,22,5,white)+dot(78,78,5,white),
    '🎄':()=>box(42,76,16,19,tan)+path('M50 6L19 43H30L12 64H24L5 82H95L76 64H88L70 43H81Z',leaf)+dot(50,11,8,gold)+dot(36,40,5,red)+dot(60,54,6,blue)+dot(40,69,6,gold),
    '🥚':()=>path('M50 5C16 6 -5 94 50 94C105 94 84 6 50 5Z',pink)+path('M21 45L36 55L50 45L64 55L79 45L82 63L64 73L50 63L36 73L18 63Z',gold)+dot(50,28,7,blue),
    '💐':()=>path('M16 38L50 94L84 38Z',leaf)+dot(24,32,19,pink)+dot(76,32,19,red)+dot(50,25,20,gold)+dot(50,43,17,pink)+dot(50,43,6,white),
    '🏖️':()=>oval(50,82,45,12,gold)+path('M50 31V83M6 43Q50 -26 94 43Z',red)+path('M31 43Q50 -20 69 43Z',white)+dot(75,71,13,blue),
    '🍦':()=>path('M21 40H79L50 96Z',gold)+dot(50,32,28,pink)+box(18,43,64,12,white),

    '🐱':()=>head(grey,path('M16 47L13 9L44 28M56 28L87 9L84 47',grey))+path('M28 64L4 58M28 71L6 77M72 64L96 58M72 71L94 77M43 25l3 9m10-9-3 9'),
    '🐶':()=>head('#ffe1a1')+path('M31 28Q2 5 5 64Q26 75 31 28M69 28Q98 5 95 64Q74 75 69 28',tan),
    '🐷':()=>head(pink,path('M17 44L12 13L41 26M59 26L88 13L83 44',pink),oval(50,66,17,11,'#ff758c')+dot(43,66,2)+dot(57,66,2)),
    '🐄':()=>head(white,path('M25 35Q10 31 15 7L34 28M75 35Q90 31 85 7L66 28',gold)+ears(ink),oval(50,69,28,15,pink)+dot(39,68,3)+dot(61,68,3))+path('M25 36Q34 24 50 24Q48 44 25 36',ink),
    '🐰':()=>head(white,oval(34,25,10,23,pink)+oval(66,25,10,23,pink)),
    '🐵':()=>head(tan,ears(pink),oval(50,65,23,15,'#ffd396')+smile+dot(46,59,1)+dot(54,59,1)),
    '🐸':()=>ears(leaf)+oval(50,55,36,32,leaf)+smile+dot(25,27,11,white)+dot(75,27,11,white)+eye(25,27)+eye(75,27),
    '🐦':()=>head(blue,path('M48 35Q22 4 48 18Q66 0 57 33',blue),beak),
    '🦆':()=>head(gold,'',oval(50,67,25,10,'#ff8e19')+path('M28 66Q50 72 72 66')),
    '🐔':()=>head(white,dot(40,21,11,red)+dot(55,16,12,red)+dot(66,25,10,red),beak),
    '🐧':()=>oval(50,51,38,45,ink)+oval(50,57,30,33,white)+eyes+beak,
    '🦜':()=>head(leaf,path('M27 37Q26 2 46 24Q68 0 63 31',red),path('M35 64Q64 44 64 83L51 70Z',gold)),
    '🐘':()=>head(grey,oval(22,48,20,32,pink)+oval(78,48,20,32,pink),path('M41 60Q39 107 78 87L73 76Q57 86 59 60',grey)),
    '🦁':()=>dot(50,50,47,tan)+head(gold,ears(gold)),
    '🐴':()=>path('M25 44L19 6L42 26L67 23L82 7L76 48L69 80H31Z',tan)+path('M28 27Q45 4 67 17L42 40L43 29Z',ink)+eyes+oval(50,75,24,15,'#ffe2b1')+dot(39,73,2)+dot(61,73,2),
    '🦒':()=>path('M37 90V46H65L71 98H37Z',gold)+dot(49,87,5,tan)+path('M35 36V13M65 36V13')+dot(35,11,6,tan)+dot(65,11,6,tan)+ears(gold)+oval(50,48,28,28,gold)+eyes+oval(50,67,21,10,'#ffd895')+dot(42,65,2)+dot(58,65,2),
    '🦘':()=>path('M58 45Q30 47 27 72L4 88L43 80L70 92H91Q88 83 68 79L60 64L81 67L75 57L68 48',tan)+oval(46,65,12,14,'#ffe5ac')+path('M49 35Q15 2 46 7L58 26Q67 2 76 7L70 29Q110 40 74 49L51 45Z',tan)+eye(63,34)+dot(86,39,4),
    '🦋':()=>path('M50 53C-8 -39 -5 69 22 57C-6 95 45 104 50 63C55 104 106 95 78 57C105 69 108 -39 50 53Z','#bd82fc')+dot(24,38,10,gold)+dot(76,38,10,gold)+dot(30,73,7,pink)+dot(70,73,7,pink)+oval(50,56,5,22,ink)+path('M50 40L39 19M50 40L61 19'),
    '🐟':()=>path('M61 50L94 26L90 51L94 76Z',gold)+oval(43,50,38,29,blue)+eye(24,44)+path('M8 56Q17 65 25 56M43 28Q56 50 43 72M57 50L70 43V57Z',gold),
    '🐢':()=>oval(25,76,11,8,leaf)+oval(58,76,11,8,leaf)+dot(79,53,17,leaf)+eye(84,48)+path('M5 67Q11 0 57 32Q73 43 73 67Z','#36ad62')+path('M11 48L32 41L50 48L66 43M32 41L36 27M50 48L45 66'),
    '🐍':()=>oval(48,82,42,12,leaf)+path('M30 80Q66 61 35 40L57 37Q86 72 46 85',leaf)+oval(45,30,30,22,leaf)+eye(32,25)+eye(56,25)+path('M43 41L27 56L14 54M27 56L23 66'),
    '🐋':()=>path('M7 62Q1 15 47 25Q68 29 74 57L80 60L77 36L88 46L97 38Q99 88 44 85Q13 83 7 62Z',blue)+eye(27,50)+path('M9 63Q22 74 36 62M41 25Q27 3 19 13M41 25Q50 2 60 13'),
    '🦈':()=>path('M6 52L36 35L47 9L57 36L80 45L96 27L91 53L96 74L77 62Q31 91 6 52Z',grey)+eye(30,44)+path('M13 57L26 67L30 59L37 66L43 57Z',white),
    '🐬':()=>path('M3 51L18 42Q27 20 43 28L59 11L58 33Q80 44 79 69L95 78L78 80L69 92L67 73Q53 52 45 55L50 72L32 58Q3 63 3 51Z',blue)+eye(30,41)+path('M7 54Q19 57 26 51'),
    '🧸':()=>oval(50,67,30,24,tan)+dot(19,62,13,tan)+dot(81,62,13,tan)+dot(28,84,13,tan)+dot(72,84,13,tan)+'<g transform="translate(12 -3) scale(.76)">'+head(tan,ears(tan))+'</g>',
    '⚽':()=>dot(50,50,44,white)+path('M50 31L69 45L62 66H38L31 45Z',ink)+path('M50 31V9M69 45L91 37M62 66L76 85M38 66L24 85M31 45L9 37')+path('M35 9L50 16L65 9M8 25L17 40L6 53M92 25L83 40L94 53M12 74L29 78L37 92M88 74L71 78L63 92',ink),
    '🚗':()=>path('M7 75V51L20 45L32 21H65L79 45L94 52V75Z',red)+path('M29 44L37 28H61L71 44ZM50 29V44','#c9f6ff')+dot(86,58,5,gold)+wheels,
    '🪆':()=>path('M40 53L23 66M60 53L77 66M38 79V94M62 79V94')+path('M41 40L23 83H77L59 40Z','#ff6595')+ears(gold)+dot(50,29,24,'#ffd9b6')+eye(41,28)+eye(59,28)+path('M43 40Q50 46 57 40M27 23Q36 -7 72 19L53 14Q43 24 27 23',gold)+dot(50,61,6,white),
    '🪁':()=>path('M43 67Q90 66 70 82T95 93')+path('M8 29L43 4L81 29L43 74Z',gold)+path('M8 29H43V4ZM43 29H81L43 74Z',red)+path('M62 70L82 81L81 68L62 83Z',blue),
    '🚂':()=>box(9,18,36,55,leaf)+box(15,26,22,22,blue)+box(63,25,16,28,gold)+box(57,19,28,10,ink)+box(42,48,49,26,red)+box(4,10,46,10,red)+wheels+dot(51,80,8,blue),
    '🤖':()=>path('M50 26V9M9 58V37M91 58V37')+dot(50,9,6,red)+box(14,21,72,65,blue,13)+box(23,35,54,27,white,10)+eyes+path('M37 73H63'),
    '✈️':()=>path('M5 58L10 25H21L30 43H75Q92 43 96 59L85 66H55L35 90H21L33 66H11Z',red)+path('M45 43L25 13H42L70 43Z',gold)+dot(44,54,5,white)+dot(60,54,5,white)+dot(76,54,5,white),
    '🧱':()=>box(10,35,80,39,red)+box(18,23,24,12,gold)+box(58,23,24,12,gold)+path('M17 45H82'),
    '🛏️':()=>box(5,22,10,63,tan)+box(15,41,37,18,white)+box(15,53,74,20,blue)+box(40,39,49,34,gold)+box(85,40,10,45,tan),
    '⏰':()=>ears(red)+path('M31 78L22 93M69 78L78 93')+dot(50,53,37,red)+dot(50,53,30,white)+path('M50 30V53L65 60')+dot(50,53,3),
    '🪔':()=>box(45,42,10,40,tan)+oval(50,85,26,7,blue)+path('M30 10H70L85 53H15Z',gold)+path('M67 54V70')+dot(67,71,3,red),
    '🧊':()=>box(20,5,60,90,'#b6edff',9)+path('M20 39H80M31 17V29M31 48V69')+box(54,16,13,13,gold),
    '🫖':()=>oval(76,50,19,22,white)+path('M35 75L6 29H18L42 50Z',red)+oval(50,59,32,28,red)+box(29,26,42,10,grey)+dot(50,20,6,ink)+path('M34 45Q26 51 28 61'),
    '🍳':()=>path('M48 50L87 10Q98 9 96 21L56 61Z',red)+dot(37,59,34,grey)+oval(36,58,26,23,white)+dot(37,56,12,gold),
    '🛁':()=>path('M17 52V20Q17 6 32 14L36 20M26 76L20 89M74 76L80 89')+dot(42,40,11,white)+dot(57,34,9,white)+dot(70,41,8,white)+path('M9 49Q12 92 74 80Q89 74 91 49Z',blue)+box(4,44,92,10,white),
    '🚽':()=>box(10,10,29,44,'#def6ff')+path('M28 53H88Q87 73 59 75L66 91H23L32 69Z',white)+box(23,46,69,10,blue)+path('M19 19H27'),
    '🪥':()=>path('M11 82L78 13L87 21L21 92Z',blue)+path('M56 35L43 22L64 4L77 15Z',white)+path('M50 17L58 24M57 11L65 18'),
    '🛋️':()=>box(10,24,80,52,leaf,12)+box(4,45,92,35,leaf,10)+box(19,55,62,24,'#cbf77c')+path('M50 26V78M17 81V88M83 81V88'),
    '📺':()=>path('M32 8L50 27L68 8M25 80V89M75 80V89')+box(6,24,88,59,tan,10)+box(13,31,58,45,blue,10)+dot(82,41,6,white)+dot(82,62,6,gold),
    '🪑':()=>box(19,8,62,65,'#9560e3',17)+box(8,42,84,42,'#ba92fa',12)+box(23,56,54,27,'#9560e3')+path('M21 84V92M79 84V92')+dot(50,31,3),
    '☀️':()=>path('M50 3V13M50 87V97M3 50H13M87 50H97M16 16L24 24M76 76L84 84M16 84L24 76M76 24L84 16')+dot(50,50,31,gold)+eyes+smile,
    '🖊️':()=>path('M9 91L15 66L73 8Q92 4 92 25L34 83Z',blue)+path('M15 66L34 83L9 91Z',gold)+path('M59 23L77 41M70 13L93 37L71 59'),
    '🎩':()=>oval(50,74,46,13,ink)+path('M23 74L16 17H84L77 74Z','#504375')+oval(50,17,34,9,grey)+path('M22 54H78V69H22Z',red),
    '🚌':()=>box(5,19,90,58,gold,11)+box(11,28,78,24,'#cbfaff')+path('M30 28V52M50 28V52M70 28V52M6 62H94')+wheels,
    '☕':()=>oval(75,58,20,17,white)+box(10,31,64,55,red,17)+oval(42,34,32,9,tan)+path('M31 20Q19 15 30 6M51 20Q39 15 50 6'),
    '📦':()=>path('M8 27L49 8L92 27V74L49 94L8 74Z','#e4a15e')+path('M8 27L49 48L92 27M49 48V94M25 20L66 40V57L76 52V35L36 15Z',gold),
    '🚢':()=>box(38,9,16,25,red)+box(20,32,55,27,white)+path('M5 56H96L75 83H19Z',blue)+dot(34,44,5,gold)+dot(57,44,5,gold)+path('M6 87Q16 78 27 87T49 87T71 87T93 87'),
    '🏪':()=>box(12,31,76,56,gold)+box(20,49,30,27,blue)+box(60,47,19,40,white)+path('M14 13H86L96 41H4Z',red)+path('M30 13L22 41H36L41 13M61 13L64 41H78L72 13',white),
    '🍟':()=>[11,28,45,62,79].map((x,i)=>box(x,i%2?5:17,11,51,gold,2)).join('')+path('M7 39Q50 62 93 39L81 92H19Z',red)+dot(50,69,12,gold),
    '💬':()=>path('M20 69Q-4 51 11 28Q35 0 78 19Q112 42 80 66Q61 78 42 74L14 90Z',white)+dot(30,45,4)+dot(50,45,4)+dot(70,45,4),
    '🦷':()=>path('M50 16Q2 -6 17 44C24 56 17 92 35 92Q50 34 65 92C83 92 76 56 83 44Q98 -6 50 16Z',white)+eyes+smile,
    '📖':()=>path('M5 18Q25 8 50 22Q75 8 95 18V85Q73 76 50 88Q27 76 5 85Z',white)+path('M50 22V88M14 33L38 36M14 48L38 51M14 63L38 66M62 36L86 33M62 51L86 48M62 66L86 63'),
    '🌙':()=>path('M60 6C-12 5 1 107 70 89L93 71Q29 76 60 6Z',gold)+eye(32,43)+path('M32 59Q37 67 45 59'),
    '🦶':()=>path('M25 40Q52 18 74 43C78 58 66 58 63 78C61 98 28 98 33 75Q16 53 25 40Z','#ffc292')+[0,1,2,3,4].map(i=>dot(23+i*14,16+i*i*.9,9-i,'#ffc292')).join('')
  };
  if (!Object.hasOwn(cards,key)) return '';
  return '<svg class="card-art" aria-hidden="true" width="1em" height="1em" viewBox="0 0 100 100" stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">'+cards[key]()+'</svg>';
}

