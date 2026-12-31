/** मौलिक अधिकारों का मूल पाठ (आधिकारिक अंग्रेज़ी)
 *  स्रोत: भारत का संविधान — विधि एवं न्याय मंत्रालय का आधिकारिक संस्करण (1 मई 2024)
 *  (पुनर्प्राप्ति-स्रोत: nyaya-gpt रिपॉज़िटरी का सरकारी PDF)
 */
interface ArticleText {
  no: string;
  title: string;
  text: string;
  hi: string;
}

export const ARTICLE_TEXTS: ArticleText[] = [
  {
    no: "14",
    title: "Equality before law",
    text: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
    hi: "राज्य भारत के क्षेत्र के भीतर किसी भी व्यक्ति को क़ानून की दृष्टि में समानता या क़ानूनों की समान सुरक्षा से वंचित नहीं करेगा।",
  },
  {
    no: "19",
    title: "Protection of certain rights regarding freedom of speech, etc.",
    text: "(1) All citizens shall have the right— (a) to freedom of speech and expression; (b) to assemble peaceably and without arms; (c) to form associations or unions, co-operative societies; (d) to move freely throughout the territory of India; (e) to reside and settle in any part of the territory of India; and * * * * * (g) to practise any profession, or to carry on any occupation, trade or business. (2) Nothing in sub-clause (a) of clause (1) shall affect the operation of any existing law, or prevent the State from making any law, in so far as such law imposes reasonable restrictions on the exercise of the right conferred by the said sub-clause in the interests of the sovereignty and integrity of India, the security of the State, friendly relations with foreign States, public order, decency or morality, or in relation to contempt of court, defamation or incitement to an offence. (3) Nothing in sub-clause (b) of the said clause shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the sovereignty and integrity of India or public order, reasonable restrictions on the exercise of the right conferred by the said sub-clause. (4) Nothing in sub-clause (c) of the said clause shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the sovereignty and integrity of India or public order or morality, reasonable restrictions on the exercise of the right conferred by the said sub-clause. (5) Nothing in sub-clauses (d) and (e) of the said clause shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, reasonable restrictions on the exercise of any of the rights conferred by the said sub-clauses either in the interests of the general public or for the protection of the interests of any Scheduled Tribe. (6) Nothing in sub-clause (g) of the said clause shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the general public, reasonable restrictions on the exercise of the right conferred by the said sub-clause, and, in particular, nothing in the said sub-clause shall affect the operation of any existing law in so far as it relates to, or prevent the State from making any law relating to,— (i) the professional or technical qualifications necessary for practising any profession or carrying on any occupation, trade or business, or (ii) the carrying on by the State, or by a corporation owned or controlled by the State, of any trade, business, industry or service, whether to the exclusion, complete or partial, of citizens or otherwise.",
    hi: "नागरिकों को भाषण-भाव, निर्वस्त्र शांतिपूर्ण सभा, संघ/सहकारी समिति, भारत में घूमने-बसने तथा व्यवसाय की स्वतंत्रता — परंतु राज्य द्वारा 'उचित प्रतिबंध' लगाए जा सकते हैं। (मूल उप-खंड (f) — संपत्ति का अधिकार — 1978 के 44वें संशोधन से हटा)",
  },
  {
    no: "20",
    title: "Protection in respect of conviction for offences",
    text: "(1) No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the Act charged as an offence, nor be subjected to a penalty greater than that which might have been inflicted under the law in force at the time of the commission of the offence. (2) No person shall be prosecuted and punished for the same offence more than once. (3) No person accused of any offence shall be compelled to be a witness against himself.",
    hi: "पूर्वव्यापी क़ानून से दंड नहीं; एक ही अपराध पर दोबारा मुक़दमा नहीं (double jeopardy); अपने विरुद्ध साक्षी बनने के लिए विवश नहीं।",
  },
  {
    no: "21",
    title: "Protection of life and personal liberty",
    text: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
    hi: "किसी को भी विधि-स्थापित प्रक्रिया के अनुसार छोड़कर जीवन या दैहिक स्वतंत्रता से वंचित नहीं किया जाएगा — निजता, तेज़ न्याय आदि कई अधिकारों की जननी धारा।",
  },
  {
    no: "21A",
    title: "Right to education",
    text: "The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine.",
    hi: "राज्य 6-14 वर्ष के सभी बच्चों को निःशुल्क व अनिवार्य शिक्षा देगा (86वाँ संशोधन, 2002)।",
  },
  {
    no: "22",
    title: "Protection against arrest and detention in certain cases",
    text: "(1) No person who is arrested shall be detained in custody without being informed, as soon as may be, of the grounds for such arrest nor shall he be denied the right to consult, and to be defended by, a legal practitioner of his choice. (2) Every person who is arrested and detained in custody shall be produced before the nearest magistrate within a period of twenty-four hours of such arrest excluding the time necessary for the journey from the place of arrest to the court of the magistrate and no such person shall be detained in custody beyond the said period without the authority of a magistrate. (3) Nothing in clauses (1) and (2) shall apply— (a) to any person who for the time being is an enemy alien; or ______________________________________________",
    hi: "गिरफ़्तारी का कारण तुरंत बताना, वकील से परामर्श का अधिकार, तथा 24 घंटे (यात्रा-समय छोड़कर) में मजिस्ट्रेट के समक्ष पेश करना अनिवार्य।",
  },
  {
    no: "32",
    title: "Remedies for enforcement of rights conferred by this Part",
    text: "(1) The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. (2) The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part. (3) Without prejudice to the powers conferred on the Supreme Court by clauses (1) and (2), Parliament may by law empower any other court to exercise within the local limits of its jurisdiction all or any of the powers exercisable by the Supreme Court under clause (2). (4) The right guaranteed by this article shall not be suspended except as otherwise provided for by this Constitution.",
    hi: "मौलिक अधिकारों की रक्षा हेतु सुप्रीम कोर्ट जाने का अधिकार स्वयं मौलिक अधिकार है — रिट (हेबियस कॉर्पस, मैंडेमस, प्रोहिबिशन, क्वो-वारंटो, सर्टियोररी) की शक्ति सहित। अंबेडकर ने इसे 'संविधान की आत्मा' कहा।",
  },
  {
    no: "39A",
    title: "Equal justice and free legal aid",
    text: "The State shall secure that the operation of the legal system promotes justice, on a basis of equal opportunity, and shall, in particular, provide free legal aid, by suitable legislation or schemes or in any other way, to ensure that opportunities for securing justice are not denied to any citizen by reason of economic or other disabilities.",
    hi: "राज्य यह सुनिश्चित करेगा कि न्याय-व्यवस्था समान अवसर के आधार पर काम करे — आर्थिक या अन्य अक्षमता के कारण किसी नागरिक को न्याय से वंचित न करने हेतु निःशुल्क विधिक सहायता देगा (हेल्पलाइन 15100)।",
  },
  {
    no: "51A",
    title: "Fundamental duties",
    text: "It shall be the duty of every citizen of India— (a) to abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem; (b) to cherish and follow the noble ideals which inspired our national struggle for freedom; (c) to uphold and protect the sovereignty, unity and integrity of India; (d) to defend the country and render national service when called upon to do so; (e) to promote harmony and the spirit of common brotherhood amongst all the people of India transcending religious, linguistic and regional or sectional diversities; to renounce practices derogatory to the dignity of women; (f) to value and preserve the rich heritage of our composite culture; (g) to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures; (h) to develop the scientific temper, humanism and the spirit of inquiry and reform; (i) to safeguard public property and to abjure violence; (j) to strive towards excellence in all spheres of individual and collective activity so that the nation constantly rises to higher levels of endeavour and achievement; (k) who is a parent or guardian to provide opportunities for education to his child or, as the case may be, ward between the age of six and fourteen years.",
    hi: "हर नागरिक के 11 मौलिक कर्तव्य — संविधान/राष्ट्रगान का सम्मान, सद्भाव, महिलाओं की गरिमा, पर्यावरण-रक्षा, वैज्ञानिक दृष्टिकोण, सार्वजनिक संपत्ति की रक्षा, उत्कृष्टता व बच्चों को शिक्षा-अवसर देना आदि (42वाँ संशोधन, 1976; (k) 86वाँ, 2002)।",
  },
];

export const articleByNo = (no: string) => ARTICLE_TEXTS.find((a) => a.no.toLowerCase() === no.toLowerCase().trim());
