export type Subject = "english" | "math" | "science" | "history";
export type BuildingId = "desk" | "shelf" | "reading" | "archive" | "printing" | "wing";
export type StaffId = "librarian" | "assistant" | "editor" | "archivist";
export type Building = { id: BuildingId; name: string; emoji: string; description: string; base: number; income: number; max: number; x: number; y: number; w: number; h: number; color: string; requires?: BuildingId };
export const BUILDINGS: Building[] = [
 {id:"desk",name:"Front Desk",emoji:"🛎️",description:"Welcome your first readers.",base:80,income:1,max:8,x:9,y:10,w:3,h:2,color:"#b98250"},
 {id:"shelf",name:"Book Shelves",emoji:"📚",description:"Fill your library with books.",base:160,income:3,max:10,x:5,y:7,w:3,h:2,color:"#9c6c47"},
 {id:"reading",name:"Reading Nook",emoji:"🪑",description:"A quiet corner for visitors.",base:350,income:7,max:8,x:13,y:7,w:4,h:3,color:"#ba8c60",requires:"shelf"},
 {id:"archive",name:"Rare Archives",emoji:"📜",description:"Preserve extraordinary texts.",base:950,income:18,max:6,x:4,y:13,w:4,h:3,color:"#8466a1",requires:"reading"},
 {id:"printing",name:"Print Studio",emoji:"🖋️",description:"Publish your own stories.",base:2400,income:45,max:6,x:13,y:13,w:4,h:3,color:"#6795a3",requires:"archive"},
 {id:"wing",name:"Grand Library Wing",emoji:"🏛️",description:"Expand into a famous institution.",base:6500,income:120,max:5,x:8,y:3,w:5,h:3,color:"#b69d6d",requires:"printing"}
];
export type Staff = {id:StaffId;name:string;emoji:string;description:string;cost:number;income:number;required?:BuildingId};
export const STAFF:Staff[]=[
{id:"librarian",name:"Librarian",emoji:"👩‍💼",description:"Helps visitors find books.",cost:230,income:2},
{id:"assistant",name:"Library Assistant",emoji:"🧑‍🎓",description:"Keeps the books organized.",cost:550,income:5,required:"shelf"},
{id:"editor",name:"Editor",emoji:"👩‍💻",description:"Creates and publishes stories.",cost:1600,income:15,required:"reading"},
{id:"archivist",name:"Archivist",emoji:"🧑‍🏫",description:"Studies your oldest collections.",cost:3800,income:40,required:"archive"}
];
export type Question={id:string;topic:string;difficulty:"Easy"|"Medium"|"Hard";text:string;answers:string[];correct:number;explanation:string};
export const QUESTIONS:Question[]=[
  {
    "id": "eng130-1",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which MLA heading is in the correct order?",
    "answers": [
      "Student, teacher, course, date",
      "Teacher, student, date, course",
      "Date, student, teacher, course",
      "Student, course, date, teacher"
    ],
    "correct": 0,
    "explanation": "Use student name, teacher, course, and date."
  },
  {
    "id": "eng130-2",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which date is correctly formatted?",
    "answers": [
      "December 12, 2026",
      "12/12/2026",
      "12 December 2026",
      "2026 December 12"
    ],
    "correct": 2,
    "explanation": "Use day month year."
  },
  {
    "id": "eng130-3",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "For this class, which citation is correct for an essay with only one source?",
    "answers": [
      "“The dog ran” (12).",
      "“The dog ran.” (12)",
      "“The dog ran” (p. 12).",
      "“The dog ran.” (12)."
    ],
    "correct": 0,
    "explanation": "The guide uses the page number alone."
  },
  {
    "id": "eng130-4",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The dog ran” (Christie, 30).",
      "“The dog ran” (30 Christie).",
      "“The dog ran” (Christie 30).",
      "“The dog ran.” (Christie 30)"
    ],
    "correct": 2,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-5",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nFor example, Victor states, “‘I loved to tend on [Elizabeth], as I should on a favourite animal’” (20).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-6",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nInstead, he appreciates Elizabeth’s “grace both of person and mind,” which relegates Elizabeth to the feminine virtue of refinement, undercutting her abilities to analyze and think for herself (20).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-7",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nIn Justine’s defense, Elizabeth cannot reason through the evidence against Justine but can only make proclamations about Justine’s innocence based on relations with her in the past within the home: “‘For my own part, I do not hesitate to say, that, notwithstanding all the evidence produced against her, I believe and rely on her perfect innocence’” (54).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-8",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nElizabeth tries to serve as a character witness to Justine’s behavior within the home by stating that Justine “‘nursed Madame Frankenstein, [Elizabeth’s] aunt, in her last illness with the greatest affection and care; and afterwards attended her own mother during a tedious illness [...]’” (54).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-9",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nBefore entering the training arena, Maya’s mentor pulls her aside, and she warns, “‘Trusting the wrong ally in there will cost you everything’” (42).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-10",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nAs the perimeter wall looms overhead, Leo realizes that the city’s promise of safety is merely “a gilded cage built to keep the districts compliant,” sparking his decision to escape (89).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-11",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nElena refuses to participate in the Capitol’s televised broadcast, making her defiance unmistakable to every viewer watching from the outer sectors: “‘I will not play a role in a game designed to divide us’” (115).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-12",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nEven when the council threatens to revoke his family's rations, Jonas insists that he “would rather starve in the wild than live on [his] knees” (163).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-13",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe rebellion officially begins when Commander Vance addresses the gathered crowd at dawn; he declares, “‘Today, the silence ends’” (204).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-14",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nBy the final chapter, Sam understands the true cost of leading the uprising against the regime: “‘Freedom is never handed over; it has to be rebuilt from the ashes’” (278).",
    "answers": [
      "Introduce with context and a dialogue tag",
      "Embedded",
      "Full sentence of context + a colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-15",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAfter the traitors of Animal Farm were slaughtered, Muriel, one of the only animals who could read, narrated the sign to Clover: “‘No animal shall kill any other animal without cause’” (91).",
    "answers": [
      "Properly blended",
      "Improperly blended"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-16",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\n“Suppose you had decided to follow Snowball, with his moonshine of windmills – Snowball, who, as we know, was no better than a criminal” states Squealer, tricking the animals into thinking that Snowball was a traitor in a way (55).",
    "answers": [
      "Properly blended",
      "Improperly blended"
    ],
    "correct": 1,
    "explanation": "The opening quotation lacks introductory context and the dialogue tag needs appropriate punctuation."
  },
  {
    "id": "eng130-17",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAfter the outer perimeter collapsed, Nora read a warning for the leaders that “‘[n]o sector shall be abandoned while civilians remain inside’” (145).",
    "answers": [
      "Properly blended",
      "Improperly blended"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-18",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\n“Think about what would have happened if you had trusted Devon, with his reckless tunnel maps – Devon, who, as we all saw, nearly got the entire squad captured” sneers Warden Cross, convincing the recruits that Devon had endangered them (128).",
    "answers": [
      "Properly blended",
      "Improperly blended"
    ],
    "correct": 1,
    "explanation": "The opening quotation lacks introductory context and the dialogue tag needs appropriate punctuation."
  },
  {
    "id": "eng130-19",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAdditionally, Devon drafted several rescue routes through the underground tunnels, though the council dismissed his warnings: “He spoke urgently about ventilation shafts, floodgates, and structural weak points, and had mapped an alternate passage beneath the river to bypass the main checkpoints. Warden Cross offered no strategy of his own, but stated coldly that Devon’s plan was reckless, and ordered the gates sealed” (112).",
    "answers": [
      "Properly blended",
      "Improperly blended"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-20",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: During the final quarter",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-21",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: during the championship meet",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-22",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Although it received mixed reviews",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Contains a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-23",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The band gained a massive following",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-24",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: throughout the entire filming process",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-25",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: the album has topped the charts in multiple countries",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-26",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The coach called a timeout",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-27",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: with her powerful vocal range",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-28",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: the fans erupted in frustration",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-29",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: While the director is known for drama",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Contains a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-30",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: when the magnesium ignited",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Contains a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-31",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: tracking the positions of the stars",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-32",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: In preparation for the match",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-33",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The sourdough bread rose quickly",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-34",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Inspired by a personal experience",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-35",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe basketball player [who scored the winning shot] became an instant hero.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-36",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe director [who won the Academy Award for Best Picture] thanked her entire crew during her speech.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-37",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe song [which was released last summer] quickly became a global hit.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-38",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nSerena Williams [who has won twenty-three Grand Slam singles titles] retired from professional tennis in 2022.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-39",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe album [that dropped at midnight] immediately broke streaming records.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-40",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe stadium [which was built over a century ago] is scheduled for major renovations next year.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-41",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nMacy Gray [whose voice is known for its unique tone] sold out every concert on her tour.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-42",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nAthletes [who train at high altitudes] often develop greater cardiovascular endurance.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-43",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe novel [which the author spent ten years writing] was adapted into a hit television series.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-44",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe actor [who played the lead role in Jumanji] spent months preparing for the character.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-45",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nMusicians [whose songs go viral on social media] can reach millions of listeners overnight.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-46",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe trophy [which is made of pure gold] is displayed in the team's headquarters.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-47",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe band [that performed at Coachella] is gaining popularity worldwide.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-48",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe script [which was written in just two weeks] turned out to be a masterpiece.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-49",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe Mona Lisa [which hangs behind bulletproof glass at the Louvre] attracts millions of visitors every year.",
    "answers": [
      "Essential — no commas",
      "Nonessential — set off with commas"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-50",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which list contains the five relative pronouns?",
    "answers": [
      "Who, whom, whose, which, that",
      "Who, what, when, where, why",
      "Although, after, as, when, while",
      "He, she, it, they, we"
    ],
    "correct": 0,
    "explanation": "Who, whom, whose, which, that."
  },
  {
    "id": "eng130-51",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which relative pronoun indicates a nonessential clause in the study guide?",
    "answers": [
      "That",
      "Which",
      "Who",
      "Whose"
    ],
    "correct": 1,
    "explanation": "Which indicates a nonessential clause in this course."
  },
  {
    "id": "eng130-52",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which relative pronoun indicates an essential clause?",
    "answers": [
      "Which",
      "Whom",
      "That",
      "Whose"
    ],
    "correct": 2,
    "explanation": "That indicates an essential clause."
  },
  {
    "id": "eng130-53",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which list correctly expands AAAWWUBBIS?",
    "answers": [
      "Although, After, As, When, While, Until, Because, Before, If, Since",
      "And, After, As, Where, While, Unless, But, Before, If, So",
      "Although, And, As, When, Where, Until, Because, But, If, Since",
      "After, Around, As, When, While, Under, Because, Before, In, Since"
    ],
    "correct": 0,
    "explanation": "These are the subordinating conjunctions listed in the guide."
  },
  {
    "id": "eng130-54",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "Which is the strongest claim addressing how choices define identity?",
    "answers": [
      "People make choices.",
      "The story has characters.",
      "Choosing to help others despite personal risk reveals courage and can change a community.",
      "The story is interesting."
    ],
    "correct": 2,
    "explanation": "A claim should be specific and arguable."
  },
  {
    "id": "eng130-55",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "What should reasoning do?",
    "answers": [
      "Repeat the quotation",
      "Explain how the evidence supports the claim",
      "Introduce unrelated evidence",
      "Summarize the entire story"
    ],
    "correct": 1,
    "explanation": "Reasoning connects evidence to the claim."
  },
  {
    "id": "eng130-56",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "Which evidence best supports a claim that a character acts courageously?",
    "answers": [
      "A description of the weather",
      "A description of the character's clothing",
      "A line showing the character risking their safety to help someone",
      "A list of chapter titles"
    ],
    "correct": 2,
    "explanation": "Choose evidence directly relevant to the claim."
  }
];
export type Save={version:1;subject:Subject;coins:number;xp:number;answered:number;correct:number;streak:number;buildings:Record<BuildingId,number>;staff:Record<StaffId,number>;unlocked:string[];questionHistory:string[];lastSaved:number};
export function freshSave():Save {return {version:1,subject:"english",coins:180,xp:0,answered:0,correct:0,streak:0,buildings:{desk:1,shelf:0,reading:0,archive:0,printing:0,wing:0},staff:{librarian:0,assistant:0,editor:0,archivist:0},unlocked:["english"],questionHistory:[],lastSaved:Date.now()};}
export function loadSave():Save {try{const raw=localStorage.getItem("studyworlds-save-v1");if(!raw)return freshSave();const v=JSON.parse(raw);if(v?.version!==1||typeof v.coins!=="number")return freshSave();const starter=freshSave();return {...starter,...v,buildings:{...starter.buildings,...v.buildings},staff:{...starter.staff,...v.staff},lastSaved:Date.now()};}catch{return freshSave();}}
export function rate(s:Save){return BUILDINGS.reduce((a,b)=>a+(s.buildings[b.id]||0)*b.income,0)+STAFF.reduce((a,p)=>a+(s.staff[p.id]||0)*p.income,0);}
export function price(b:Building,level:number){return Math.floor(b.base*Math.pow(1.65,level));}
export function nextQuestion(history:string[],previous?:string){const pool=QUESTIONS.filter(q=>q.id!==previous);const unseen=pool.filter(q=>!history.includes(q.id));const list=unseen.length?unseen:pool;return list[Math.floor(Math.random()*list.length)];}
export const WORLD_INFO=[{id:"english",name:"The Grand Library",subtitle:"Read. Write. Build.",icon:"📚",status:"Open",color:"#b88759"},{id:"math",name:"Number City",subtitle:"Build a mathematical metropolis.",icon:"🧮",status:"Coming soon",color:"#7395cd"},{id:"science",name:"Discovery Labs",subtitle:"Research inventions and experiments.",icon:"🧪",status:"Coming soon",color:"#83ae8b"},{id:"history",name:"Time Travelers",subtitle:"Rebuild civilizations across time.",icon:"🏛️",status:"Coming soon",color:"#b59a76"}] as const;
