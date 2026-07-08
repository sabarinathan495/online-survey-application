// App.js

// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const allQuestions = [
//     "How satisfied are you with our service?",
//     "How do you rate our website?",
//     "Was the product quality good?",
//     "Would you recommend us to your friends?",
//     "How was the customer support?",
//     "Was the delivery on time?",
//     "Are you satisfied with the product price?",
//     "Will you purchase from us again?"
//   ];

//   const [questions] = useState(
//     [...allQuestions]
//       .sort(() => Math.random() - 0.5)
//       .slice(0, 5)
//   );

//   const [answers, setAnswers] = useState({});
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (question, value) => {
//     setAnswers({
//       ...answers,
//       [question]: value
//     });
//   };

//   const handleSubmit = () => {

//     const answered = questions.filter(q => answers[q]).length;

//     if (answered !== 5) {
//       alert("Please answer all the questions.");
//       return;
//     }

//     setSubmitted(true);
//   };

//   const score = questions.filter(q => answers[q]).length;

//   if (submitted) {
//     return (
//       <div className="container">

//         <div className="result">

//           <h1>Survey Result</h1>

//           <h2>🎉 Thank You!</h2>

//           <p><b>Total Questions :</b> 5</p>

//           <p><b>Answered :</b> {score}</p>

//           <h2>Score : {score}/5</h2>

//           {score === 5 ? (
//             <p className="msg">
//               🌟 Excellent! Thank you for your valuable feedback.
//             </p>
//           ) : (
//             <p className="msg">
//               😊 Thank you for participating in the survey.
//             </p>
//           )}

//           <button
//             onClick={() => {
//               setAnswers({});
//               setSubmitted(false);
//               window.location.reload();
//             }}
//           >
//             Take Survey Again
//           </button>

//         </div>

//       </div>
//     );
//   }

//   return (

//     <div className="container">

//       <h1>📝 Online Survey Form</h1>

//       <p className="title">
//         Please answer the following five questions.
//       </p>

//       {questions.map((question, index) => (

//         <div className="card" key={index}>

//           <h3>Question {index + 1}</h3>

//           <p>{question}</p>

//           <select
//             value={answers[question] || ""}
//             onChange={(e) =>
//               handleChange(question, e.target.value)
//             }
//           >
//             <option value="">Select Answer</option>
//             <option value="Excellent">Excellent</option>
//             <option value="Good">Good</option>
//             <option value="Average">Average</option>
//             <option value="Poor">Poor</option>
//           </select>

//         </div>

//       ))}

//       <button onClick={handleSubmit}>
//         Submit Survey
//       </button>

//     </div>

//   );
// }

// export default App;

import React, { useState } from "react";
import "./App.css";

function App() {

  const allQuestions = [
    "How satisfied are you with our service?",
    "How do you rate our website?",
    "Was the product quality good?",
    "Would you recommend us to your friends?",
    "How was the customer support?",
    "Was the delivery on time?",
    "Are you satisfied with the product price?",
    "Will you purchase from us again?"
  ];

  const [questions] = useState(
    [...allQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5)
  );

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (question, value) => {
    setAnswers({
      ...answers,
      [question]: value
    });
  };

  const handleSubmit = () => {

    if (Object.keys(answers).length !== 5) {
      alert("Please answer all the questions.");
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {

    return (

      <div className="container">

        <div className="result">

          <h1>🎉 Survey Submitted</h1>

          <p>Thank you for your valuable feedback.</p>

          <h2>Your Score</h2>

          <div className="score">
            {Object.keys(answers).length}/5
          </div>

          <button
            onClick={() => window.location.reload()}
          >
            Take Survey Again
          </button>

        </div>

      </div>

    );
  }

  return (

    <div className="container">

      <h1>📝 Online Survey</h1>

      <p className="subtitle">
        Please answer all five questions.
      </p>

      {

        questions.map((question, index) => (

          <div className="card" key={index}>

            <h3>Question {index + 1}</h3>

            <p>{question}</p>

            <select

              value={answers[question] || ""}

              onChange={(e) =>
                handleChange(question, e.target.value)
              }

            >

              <option value="">
                Select Answer
              </option>

              <option value="Excellent">
                Excellent
              </option>

              <option value="Good">
                Good
              </option>

              <option value="Average">
                Average
              </option>

              <option value="Poor">
                Poor
              </option>

            </select>

          </div>

        ))

      }

      <button
        className="submit"
        onClick={handleSubmit}
      >
        Submit Survey
      </button>

    </div>

  );

}

export default App;