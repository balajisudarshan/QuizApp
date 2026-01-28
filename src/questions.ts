export type Quiz = {
    quizName:string,
    questions:Question[]
}

export type Question = {
    title:string
    options:Option[]
    score:number
    negativeScore?:number
}

export type Option={
    text:string
    isCorrect:boolean
    score?:number
}

export const quiz:Quiz={
    quizName:"Intro to Html",
    questions: [
  {
    title: "What is the use of H1",
    score: 5,
    negativeScore: 2,
    options: [
      { text: "Paragraph", isCorrect: false },
      { text: "Heading", isCorrect: true, score: 2 },
      { text: "Button", isCorrect: false },
      { text: "To divide", isCorrect: false }
    ]
  },
  {
    title: "Which tag is used to create a paragraph",
    score: 5,
    negativeScore: 2,
    options: [
      { text: "<div>", isCorrect: false },
      { text: "<p>", isCorrect: true, score: 2 },
      { text: "<span>", isCorrect: false },
      { text: "<h3>", isCorrect: false }
    ]
  },
  {
    title: "Which HTML tag is used to insert an image",
    score: 5,
    options: [
      { text: "<image>", isCorrect: false },
      { text: "<img>", isCorrect: true, score: 2 },
      { text: "<pic>", isCorrect: false },
      { text: "<src>", isCorrect: false }
    ]
  },
  {
    title: "Which attribute is used to provide an alternate text for image",
    score: 5,
    negativeScore: 2,
    options: [
      { text: "title", isCorrect: false },
      { text: "alt", isCorrect: true, score: 2 },
      { text: "src", isCorrect: false },
      { text: "href", isCorrect: false }
    ]
  },
  {
    title: "Which tag is used to create a hyperlink",
    score: 5,
    negativeScore: 2,
    options: [
      { text: "<link>", isCorrect: false },
      { text: "<a>", isCorrect: true, score: 2 },
      { text: "<href>", isCorrect: false },
      { text: "<url>", isCorrect: false }
    ]
  },
  {
    title: "Which tag is used to create an unordered list",
    score: 5,
    negativeScore: 2,
    options: [
      { text: "<ol>", isCorrect: false },
      { text: "<ul>", isCorrect: true, score: 2 },
      { text: "<li>", isCorrect: false },
      { text: "<list>", isCorrect: false }
    ]
  }
]

}


// {
//     quizName: "Intro to HTML",
//         questions: [
//             {
//                 title: "What is the use of DOCTYPE html",
//                 options: [
//                     {
//                         text: "Option 1",
//                         isCorrect: false,
//                     },
//                     {
//                         text: "Option 1",
//                         score: 2,
//                     },
//                     {
//                         text: "Option 1",
//                         isCorrect: false,
//                     },
//                     {
//                         text: "Option 1",
//                         isCorrect: false,
//                     }
//                 ],
//                 negativeScore: 2,
//                 score: 5,
//             }
//         ]
// }
