import {starter,furnitureIncome,furnitureBonus,type Library} from "./library";
export type Subject = "english";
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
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
      "Correct blending",
      "Incorrect blending"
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
      "Correct blending",
      "Incorrect blending"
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
      "Correct blending",
      "Incorrect blending"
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
      "Correct blending",
      "Incorrect blending"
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
      "Correct blending",
      "Incorrect blending"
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
    "explanation": "Although is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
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
    "explanation": "While is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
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
    "explanation": "When is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
      "Essential (no commas)",
      "Nonessential (commas)"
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
  },
  {
    "id": "eng130-57",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The orchestra rehearsed until sunset",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-58",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The goalkeeper blocked the final shot",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-59",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Our class visited the museum",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-60",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The lights flickered during the storm",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-61",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The editor revised the final paragraph",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-62",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The team celebrated its victory",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-63",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Several students volunteered at the shelter",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-64",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The train arrived ten minutes early",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-65",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The audience applauded the performers",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-66",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The librarian returned the books",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-67",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The photographer captured the sunset",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-68",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: The debate ended before lunch",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 0,
    "explanation": "Contains a subject and verb and expresses a complete thought."
  },
  {
    "id": "eng130-69",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Although the roads were icy",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Although is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-70",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Because the speaker arrived late",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Because is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-71",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: While the audience waited quietly",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "While is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-72",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: When the final bell rang",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "When is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-73",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: If the weather improves tomorrow",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "If is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-74",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Before the orchestra began playing",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Before is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-75",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Since the library closed early",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Since is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-76",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Until the coach returns",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Until is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-77",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: As the sun disappeared behind the hills",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "As is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-78",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: After the students finished their projects",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "After is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-79",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Although the ending surprised everyone",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Although is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-80",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Because the printer stopped working",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 1,
    "explanation": "Because is an AAAWWUBBIS subordinating conjunction. The clause has a subject and verb but cannot stand alone."
  },
  {
    "id": "eng130-81",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Across the crowded gymnasium",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-82",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: During the final rehearsal",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-83",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: With a stack of unfinished assignments",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-84",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Running toward the finish line",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-85",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: To finish the project on time",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-86",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Under the old wooden bridge",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-87",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Surrounded by cheering fans",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-88",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Throughout the entire semester",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-89",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Without a clear explanation",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-90",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Hoping for a better result",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-91",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: Near the entrance to the auditorium",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-92",
    "topic": "Phrases and clauses",
    "difficulty": "Medium",
    "text": "Classify the following words: After the championship game",
    "answers": [
      "Independent clause (IC)",
      "Dependent clause (DC)",
      "Phrase (P)"
    ],
    "correct": 2,
    "explanation": "Does not contain a complete subject–verb pair."
  },
  {
    "id": "eng130-93",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nStudents [who submit their assignments early] may revise them before Friday.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-94",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe books [that contain handwritten notes] belong on the top shelf.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-95",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nMy only brother [who lives in Denver] is visiting this weekend.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-96",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe Pacific Ocean [which covers a vast area] borders California.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-97",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nPlayers [whose uniforms are missing] must report to the coach.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-98",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe essay [that received the highest score] will be displayed.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-99",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe Eiffel Tower [which stands in Paris] attracts many visitors.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-100",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nMrs. Carter [who teaches our English class] organized the contest.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-101",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nAnyone [who needs a ride] should sign the form.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-102",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe paintings [that survived the fire] were restored.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-103",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nEarth [which orbits the sun] has one natural satellite.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-104",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe students [whom the committee selected] received awards.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-105",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nOur school principal [who announced the schedule yesterday] greeted the visitors.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-106",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe jacket [that has a broken zipper] is mine.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-107",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nMount Everest [which lies in the Himalayas] attracts experienced climbers.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-108",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nReaders [who enjoy mysteries] might like this novel.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-109",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nThe packages [that arrived this morning] are on the counter.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 0,
    "explanation": "Identifies the noun being discussed; do not add commas."
  },
  {
    "id": "eng130-110",
    "topic": "Relative clauses",
    "difficulty": "Medium",
    "text": "Classify the bracketed relative clause:\nWilliam Shakespeare [who wrote many plays] remains widely studied.",
    "answers": [
      "Essential (no commas)",
      "Nonessential (commas)"
    ],
    "correct": 1,
    "explanation": "Adds extra information; use commas around the clause."
  },
  {
    "id": "eng130-111",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nMara discovers that her closest friend has hidden the map, and she admits, “‘I should have told you sooner’” (41).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-112",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nMara discovers that her closest friend has hidden the map: “‘I should have told you sooner’” (41).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-113",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nDuring the final rehearsal, the director addresses the nervous cast, and he explains, “‘A mistake does not have to ruin the performance’” (62).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-114",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nDuring the final rehearsal, the director addresses the nervous cast: “‘A mistake does not have to ruin the performance’” (62).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-115",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nAfter the bridge collapses, the captain turns to his crew, and he orders, “‘Find another way across the river’” (85).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-116",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nAfter the bridge collapses, the captain turns to his crew: “‘Find another way across the river’” (85).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-117",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nWhen the village runs out of supplies, Lena speaks to the council, and she insists, “‘We cannot abandon our neighbors’” (103).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-118",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nWhen the village runs out of supplies, Lena speaks to the council: “‘We cannot abandon our neighbors’” (103).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-119",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nBefore leaving the station, Eli makes a promise to his sister, and he says, “‘I will return before winter’” (27).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-120",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nBefore leaving the station, Eli makes a promise to his sister: “‘I will return before winter’” (27).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-121",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nAt the end of the trial, the witness finally speaks, and she declares, “‘I saw the entire event’” (119).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 0,
    "explanation": "A dialogue tag introduces the quotation with a comma."
  },
  {
    "id": "eng130-122",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nAt the end of the trial, the witness finally speaks: “‘I saw the entire event’” (119).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 2,
    "explanation": "A complete sentence introduces the quotation with a colon."
  },
  {
    "id": "eng130-123",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “a promise that could not be broken” (34).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-124",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “the only safe route through the valley” (41).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-125",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “a chance to repair the damage” (48).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-126",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “a reminder of her earlier failure” (55).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-127",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “the beginning of a difficult journey” (62).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-128",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “an unexpected act of kindness” (69).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-129",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “a symbol of the town’s courage” (76).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-130",
    "topic": "Quotation blending",
    "difficulty": "Medium",
    "text": "Identify the blending style:\nThe narrator describes the event as “a decision that changed everything” (83).",
    "answers": [
      "Context + dialogue tag",
      "Embedded in sentence",
      "Full sentence + colon"
    ],
    "correct": 1,
    "explanation": "The quotation is integrated into the writer’s sentence."
  },
  {
    "id": "eng130-131",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nMara discovers that her closest friend has hidden the map, and she admits, “‘I should have told you sooner’” (41).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-132",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nMara discovers that her closest friend has hidden the map, and she admits “‘I should have told you sooner’” (41).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-133",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nDuring the final rehearsal, the director addresses the nervous cast, and he explains, “‘A mistake does not have to ruin the performance’” (62).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-134",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nDuring the final rehearsal, the director addresses the nervous cast, and he explains “‘A mistake does not have to ruin the performance’” (62).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-135",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAfter the bridge collapses, the captain turns to his crew, and he orders, “‘Find another way across the river’” (85).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-136",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAfter the bridge collapses, the captain turns to his crew, and he orders “‘Find another way across the river’” (85).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-137",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nWhen the village runs out of supplies, Lena speaks to the council, and she insists, “‘We cannot abandon our neighbors’” (103).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-138",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nWhen the village runs out of supplies, Lena speaks to the council, and she insists “‘We cannot abandon our neighbors’” (103).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-139",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nBefore leaving the station, Eli makes a promise to his sister, and he says, “‘I will return before winter’” (27).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-140",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nBefore leaving the station, Eli makes a promise to his sister, and he says “‘I will return before winter’” (27).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-141",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAt the end of the trial, the witness finally speaks, and she declares, “‘I saw the entire event’” (119).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 0,
    "explanation": "The quotation is integrated with context and a citation."
  },
  {
    "id": "eng130-142",
    "topic": "Blending correctness",
    "difficulty": "Medium",
    "text": "Is this quotation properly blended?\nAt the end of the trial, the witness finally speaks, and she declares “‘I saw the entire event’” (119).",
    "answers": [
      "Correct blending",
      "Incorrect blending"
    ],
    "correct": 1,
    "explanation": "A dialogue tag requires a comma before the quotation."
  },
  {
    "id": "eng130-143",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which date is correctly formatted?",
    "answers": [
      "5 March 2026",
      "March 5, 2026",
      "2026 March 5",
      "5, March 2026"
    ],
    "correct": 0,
    "explanation": "Use day month year."
  },
  {
    "id": "eng130-144",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which date is correctly formatted?",
    "answers": [
      "October 19, 2025",
      "2025 October 19",
      "19, October 2025",
      "19 October 2025"
    ],
    "correct": 3,
    "explanation": "Use day month year."
  },
  {
    "id": "eng130-145",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which date is correctly formatted?",
    "answers": [
      "2027 January 2",
      "2, January 2027",
      "2 January 2027",
      "January 2, 2027"
    ],
    "correct": 2,
    "explanation": "Use day month year."
  },
  {
    "id": "eng130-146",
    "topic": "MLA",
    "difficulty": "Easy",
    "text": "Which date is correctly formatted?",
    "answers": [
      "28, February 2026",
      "28 February 2026",
      "February 28, 2026",
      "2026 February 28"
    ],
    "correct": 1,
    "explanation": "Use day month year."
  },
  {
    "id": "eng130-147",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The room was silent” (Orwell 23).",
      "“The room was silent.” (Orwell 23)",
      "“The room was silent” (Orwell, 23).",
      "“The room was silent” (23 Orwell)."
    ],
    "correct": 0,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-148",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The gate opened slowly.” (Shelley 34)",
      "“The gate opened slowly” (Shelley, 34).",
      "“The gate opened slowly” (34 Shelley).",
      "“The gate opened slowly” (Shelley 34)."
    ],
    "correct": 3,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-149",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The crowd waited outside” (Christie, 45).",
      "“The crowd waited outside” (45 Christie).",
      "“The crowd waited outside” (Christie 45).",
      "“The crowd waited outside.” (Christie 45)"
    ],
    "correct": 2,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-150",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The letter arrived at dawn” (56 Dickens).",
      "“The letter arrived at dawn” (Dickens 56).",
      "“The letter arrived at dawn.” (Dickens 56)",
      "“The letter arrived at dawn” (Dickens, 56)."
    ],
    "correct": 1,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-151",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The road was empty” (Austen 67).",
      "“The road was empty.” (Austen 67)",
      "“The road was empty” (Austen, 67).",
      "“The road was empty” (67 Austen)."
    ],
    "correct": 0,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-152",
    "topic": "MLA",
    "difficulty": "Medium",
    "text": "Which citation is correct for an essay with multiple sources?",
    "answers": [
      "“The wind grew stronger.” (Bradbury 78)",
      "“The wind grew stronger” (Bradbury, 78).",
      "“The wind grew stronger” (78 Bradbury).",
      "“The wind grew stronger” (Bradbury 78)."
    ],
    "correct": 3,
    "explanation": "Use author surname and page number, with punctuation after the citation."
  },
  {
    "id": "eng130-153",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which word is a subordinating conjunction?",
    "answers": [
      "However",
      "Although",
      "Therefore",
      "Moreover"
    ],
    "correct": 1,
    "explanation": "Although introduces a dependent clause."
  },
  {
    "id": "eng130-154",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which word is a relative pronoun?",
    "answers": [
      "Because",
      "Until",
      "Whose",
      "While"
    ],
    "correct": 2,
    "explanation": "Whose is a relative pronoun."
  },
  {
    "id": "eng130-155",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which sentence contains a dependent clause?",
    "answers": [
      "The team won.",
      "The team won because it practiced.",
      "The team won and celebrated.",
      "The team celebrated."
    ],
    "correct": 1,
    "explanation": "Because it practiced cannot stand alone."
  },
  {
    "id": "eng130-156",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which is a complete sentence?",
    "answers": [
      "Although the storm ended",
      "During the storm",
      "The storm ended at noon.",
      "Waiting for the storm to end"
    ],
    "correct": 2,
    "explanation": "It has a subject, verb, and complete thought."
  },
  {
    "id": "eng130-157",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which sentence correctly punctuates the nonessential clause?",
    "answers": [
      "My only sister who lives in Boston is visiting.",
      "My only sister, who lives in Boston, is visiting.",
      "My only sister who lives in Boston, is visiting.",
      "My only sister, who lives in Boston is visiting."
    ],
    "correct": 1,
    "explanation": "Use commas on both sides of a nonessential clause."
  },
  {
    "id": "eng130-158",
    "topic": "Grammar",
    "difficulty": "Medium",
    "text": "Which sentence correctly punctuates the essential clause?",
    "answers": [
      "Students, who finish early, may leave.",
      "Students who finish early may leave.",
      "Students who finish early, may leave.",
      "Students, who finish early may leave."
    ],
    "correct": 1,
    "explanation": "The clause identifies which students may leave."
  },
  {
    "id": "eng130-159",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "Which is the strongest claim about perseverance?",
    "answers": [
      "Perseverance makes every problem disappear.",
      "Perseverance prevents characters from needing help.",
      "Perseverance builds confidence through setbacks.",
      "Perseverance means avoiding difficult choices."
    ],
    "correct": 2,
    "explanation": "A strong claim is specific and arguable."
  },
  {
    "id": "eng130-160",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "Which evidence best supports a claim that a character is loyal?",
    "answers": [
      "The character buys a blue coat before leaving town.",
      "The character helps a friend despite danger.",
      "The character walks through town after the storm.",
      "The character reads a letter before going home."
    ],
    "correct": 1,
    "explanation": "The action directly demonstrates loyalty."
  },
  {
    "id": "eng130-161",
    "topic": "Claim, evidence, reasoning",
    "difficulty": "Medium",
    "text": "Which sentence provides reasoning?",
    "answers": [
      "The author writes, ‘She stayed’ (42).",
      "The story takes place at night near the village.",
      "Staying despite danger demonstrates loyalty.",
      "Maya is introduced as the main character."
    ],
    "correct": 2,
    "explanation": "Reasoning explains how evidence supports a claim."
  }
];
export type SpaceProgress={original?:Record<string,unknown>;coins:number;best:number;checkpoint:number;skin:string;owned:string[];runs:number;hits:number;cleared:number;pending?:string};
export const freshSpace=():SpaceProgress=>({coins:0,best:0,checkpoint:0,skin:'scholar',owned:['scholar'],runs:0,hits:0,cleared:0});
export type Save={space?:SpaceProgress;version:1;library?:Library;visits?:number;rewardLevel?:number;land?:number;decor?:{x:number;y:number;kind:string}[];subject:Subject;coins:number;xp:number;answered:number;correct:number;streak:number;buildings:Record<BuildingId,number>;staff:Record<StaffId,number>;unlocked:string[];questionHistory:string[];learning?:Record<string,{missed:boolean;last:number}>;lastSaved:number};
export function freshSave():Save {return {version:1,space:freshSpace(),library:starter(),rewardLevel:0,land:0,decor:[],subject:"english",coins:180,xp:0,answered:0,correct:0,streak:0,buildings:{desk:1,shelf:0,reading:0,archive:0,printing:0,wing:0},staff:{librarian:0,assistant:0,editor:0,archivist:0},unlocked:["english"],questionHistory:[],lastSaved:Date.now()};}
export function loadSave():Save {try{const raw=localStorage.getItem("studyworlds-save-v1");if(!raw)return freshSave();const v=JSON.parse(raw);if(v?.version!==1||typeof v.coins!=="number")return freshSave();const starter=freshSave();return {...starter,...v,buildings:{...starter.buildings,...v.buildings},staff:{...starter.staff,...v.staff},lastSaved:Date.now()};}catch{return freshSave();}}
export function rate(s:Save){return furnitureIncome(s.library||starter())+(BUILDINGS.reduce((a,b)=>a+(s.buildings[b.id]||0)*b.income,0)+STAFF.reduce((a,p)=>a+(s.staff[p.id]||0)*p.income,0))/5;}
export function price(b:Building,level:number){return Math.floor(b.base*Math.pow(1.65,level));}
export function nextQuestion(history:string[],previous?:string,questions:Question[]=QUESTIONS){const pool=questions.length===1?questions:questions.filter(q=>q.id!==previous);const unseen=pool.filter(q=>!history.includes(q.id));const list=unseen.length?unseen:pool;return list[Math.floor(Math.random()*list.length)];}

export const rewardMultiplier=(s:Save)=>1+furnitureBonus(s.library||starter())+(s.rewardLevel||0)*0.25+Object.values(s.buildings).reduce((a,n)=>a+n,0)*0.05;
export const rewardCost=(s:Save)=>Math.round(250*Math.pow(1.65,s.rewardLevel||0));
export const questionReward=(s:Save,q:Question)=>Math.round(((q.difficulty==="Hard"?180:q.difficulty==="Medium"?120:80)+Math.min(s.streak,10)*15)*rewardMultiplier(s));

export function learnStatus(s:Save,id:string){return s.learning?.[id]?.missed?"Previously missed":s.questionHistory.includes(id)||s.learning?.[id]?"Seen before":"New";}
export function adaptiveQuestion(s:Save,previous?:string,bank:Question[]=QUESTIONS):Question{
 const pool=bank.filter(q=>q.id!==previous);if(!pool.length)return bank[0]||QUESTIONS[0];
 const missed=pool.filter(q=>s.learning?.[q.id]?.missed);
 const due=missed.filter(q=>s.answered-(s.learning?.[q.id]?.last??0)>=3);
 const unseen=pool.filter(q=>learnStatus(s,q.id)==="New");
 const recent=new Set(s.questionHistory.slice(-5));
 const review=pool.filter(q=>!recent.has(q.id)&&!s.learning?.[q.id]?.missed);
 const list=due.length?due:unseen.length?unseen:review.length?review:missed.length?missed:pool;
 return list[Math.floor(Math.random()*list.length)];
}

export function shuffleQuestion(q:Question):Question{const entries=q.answers.map((answer,index)=>({answer,index}));for(let i=entries.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[entries[i],entries[j]]=[entries[j],entries[i]];}return {...q,answers:entries.map(e=>e.answer),correct:entries.findIndex(e=>e.index===q.correct)};}
