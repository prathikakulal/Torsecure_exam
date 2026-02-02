// // import React, { useState } from "react";

// // function Calculator() {
// //   const [input, setInput] = useState("");

// //   const handleClick = (value) => {
// //     setInput(input + value);
// //   };

// //   const clearInput = () => {
// //     setInput("");
// //   };

// //   const calculateResult = () => {
// //     try {
// //       setInput(eval(input).toString());
// //     } catch (error) {
// //       setInput("Error");
// //     }
// //   };

// //   return (
// //     <div style={styles.container}>
// //       <h2>React Calculator</h2>

// //       <input
// //         type="text"
// //         value={input}
// //         readOnly
// //         style={styles.display}
// //       />

// //       <div style={styles.buttons}>
// //         {["7", "8", "9", "/"].map((btn) => (
// //           <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
// //         ))}
// //         {["4", "5", "6", "*"].map((btn) => (
// //           <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
// //         ))}
// //         {["1", "2", "3", "-"].map((btn) => (
// //           <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
// //         ))}
// //         {["0", ".", "+"].map((btn) => (
// //           <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
// //         ))}

// //         <button onClick={calculateResult} style={styles.equal}>=</button>
// //         <button onClick={clearInput} style={styles.clear}>C</button>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     width: "250px",
// //     margin: "50px auto",
// //     textAlign: "center",
// //     padding: "20px",
// //     border: "1px solid #ccc",
// //     borderRadius: "8px"
// //   },
// //   display: {
// //     width: "100%",
// //     height: "40px",
// //     marginBottom: "10px",
// //     fontSize: "18px",
// //     textAlign: "right"
// //   },
// //   buttons: {
// //     display: "grid",
// //     gridTemplateColumns: "repeat(4, 1fr)",
// //     gap: "8px"
// //   },
// //   equal: {
// //     gridColumn: "span 2",
// //     backgroundColor: "#4CAF50",
// //     color: "white"
// //   },
// //   clear: {
// //     gridColumn: "span 2",
// //     backgroundColor: "#f44336",
// //     color: "white"
// //   }
// // };

// // export default Calculator;













// import React, { useState } from "react";
// import { Delete, RotateCcw, Equal } from "lucide-react";

// /**
//  * A modern, responsive calculator built with React and Tailwind CSS.
//  * Features a sleek dark/glassmorphism design and robust calculation logic.
//  */
// export default function Calculator() {
//   const [input, setInput] = useState("");
//   const [result, setResult] = useState("");

//   // Handles button clicks for numbers and operators
//   const handleClick = (value) => {
//     // Prevent multiple operators in a row
//     const lastChar = input.slice(-1);
//     const operators = ["+", "-", "*", "/"];
//     if (operators.includes(value) && operators.includes(lastChar)) {
//       setInput(input.slice(0, -1) + value);
//       return;
//     }
//     setInput((prev) => prev + value);
//   };

//   // Clears all state
//   const clearInput = () => {
//     setInput("");
//     setResult("");
//   };

//   // Deletes the last character
//   const deleteLast = () => {
//     setInput((prev) => prev.slice(0, -1));
//   };

//   // Safe calculation using Function constructor instead of eval
//   const calculateResult = () => {
//     try {
//       if (!input) return;
//       // Remove any trailing operator before calculating
//       const sanitizedInput = input.replace(/[+\-*/]$/, "");
//       // Using Function constructor for a slightly safer alternative to eval in this context
//       const calc = new Function(`return ${sanitizedInput}`)();
//       setResult(calc.toString());
//       setInput(calc.toString());
//     } catch (error) {
//       setResult("Error");
//     }
//   };

//   const buttons = [
//     { label: "7", type: "num" }, { label: "8", type: "num" }, { label: "9", type: "num" }, { label: "/", type: "op", color: "text-blue-400" },
//     { label: "4", type: "num" }, { label: "5", type: "num" }, { label: "6", type: "num" }, { label: "*", type: "op", color: "text-blue-400" },
//     { label: "1", type: "num" }, { label: "2", type: "num" }, { label: "3", type: "num" }, { label: "-", type: "op", color: "text-blue-400" },
//     { label: "0", type: "num" }, { label: ".", type: "num" }, { label: "C", type: "clear", color: "text-red-400" }, { label: "+", type: "op", color: "text-blue-400" },
//   ];

//   return (
//     <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans">
//       <div className="w-full max-w-xs bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-6 rounded-[2.5rem] shadow-2xl">
        
//         {/* Display Area */}
//         <div className="mb-8 px-2">
//           <div className="text-slate-500 text-sm text-right h-6 overflow-hidden transition-all">
//             {result && !input.includes("Error") ? `Ans: ${result}` : ""}
//           </div>
//           <div className="text-white text-4xl font-light text-right mt-1 break-all overflow-hidden h-12">
//             {input || "0"}
//           </div>
//         </div>

//         {/* Action Row */}
//         <div className="grid grid-cols-4 gap-3 mb-4">
//           <button 
//             onClick={clearInput}
//             className="flex items-center justify-center h-14 rounded-2xl bg-slate-800/50 hover:bg-slate-700/50 text-red-400 transition-all active:scale-95"
//             title="Clear"
//           >
//             <RotateCcw size={20} />
//           </button>
//           <button 
//             onClick={deleteLast}
//             className="flex items-center justify-center h-14 rounded-2xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 transition-all active:scale-95 col-span-1"
//           >
//             <Delete size={20} />
//           </button>
//           <button 
//             onClick={calculateResult}
//             className="flex items-center justify-center h-14 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white transition-all active:scale-95 col-span-2 shadow-lg shadow-blue-900/20"
//           >
//             <Equal size={24} />
//           </button>
//         </div>

//         {/* Keypad */}
//         <div className="grid grid-cols-4 gap-3">
//           {buttons.map((btn, idx) => (
//             <button
//               key={idx}
//               onClick={() => btn.type === "clear" ? clearInput() : handleClick(btn.label)}
//               className={`
//                 h-14 rounded-2xl flex items-center justify-center text-xl font-medium transition-all active:scale-90
//                 ${btn.type === "num" 
//                   ? "bg-slate-800/30 text-slate-200 hover:bg-slate-700/40" 
//                   : "bg-slate-800/50 hover:bg-slate-700/60"
//                 }
//                 ${btn.color || ""}
//               `}
//             >
//               {btn.label}
//             </button>
//           ))}
//         </div>

//         <div className="mt-6 flex justify-center">
//           <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState } from "react";


// export default function Calculator() {
//   const [input, setInput] = useState("");
//   const [result, setResult] = useState("");

//   const handleClick = (value) => {
//     const operators = ["+", "-", "*", "/"];
//     if (operators.includes(value) && operators.includes(input.slice(-1))) {
//       setInput(input.slice(0, -1) + value);
//       return;
//     }
//     setInput((prev) => prev + value);
//   };

//   const clearInput = () => {
//     setInput("");
//     setResult("");
//   };

//   const deleteLast = () => {
//     setInput((prev) => prev.slice(0, -1));
//   };

//   const calculateResult = () => {
//     try {
//       if (!input) return;
//       const sanitizedInput = input.replace(/[+\-*/]$/, "");
//       // eslint-disable-next-line no-new-func
//       const calc = new Function(`return ${sanitizedInput}`)();
//       setResult(calc.toString());
//       setInput(calc.toString());
//     } catch (error) {
//       setResult("Error");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         {/* Display */}
//         <div style={styles.displayArea}>
//           <div style={styles.history}>{result && `Ans: ${result}`}</div>
//           <div style={styles.currentInput}>{input || "0"}</div>
//         </div>

//         {/* Action Row */}
//         <div style={styles.grid}>
//           <button onClick={clearInput} style={{ ...styles.btn, ...styles.btnAction, color: "#ff5f56" }}>C</button>
//           <button onClick={deleteLast} style={{ ...styles.btn, ...styles.btnAction }}>⌫</button>
//           <button onClick={calculateResult} style={{ ...styles.btn, ...styles.btnEqual }}>=</button>
//         </div>

//         {/* Keypad */}
//         <div style={styles.grid}>
//           {["7", "8", "9", "/"].map((char) => (
//             <button key={char} onClick={() => handleClick(char)} style={char === "/" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
//           ))}
//           {["4", "5", "6", "*"].map((char) => (
//             <button key={char} onClick={() => handleClick(char)} style={char === "*" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
//           ))}
//           {["1", "2", "3", "-"].map((char) => (
//             <button key={char} onClick={() => handleClick(char)} style={char === "-" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
//           ))}
//           {["0", ".", "+"].map((char) => (
//             <button key={char} onClick={() => handleClick(char)} style={char === "+" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
//           ))}
//         </div>
        
//         <div style={styles.handle}></div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#0f172a",
//     fontFamily: "system-ui, -apple-system, sans-serif",
//   },
//   card: {
//     width: "320px",
//     backgroundColor: "rgba(30, 41, 59, 0.8)",
//     backdropFilter: "blur(10px)",
//     border: "1px solid #334155",
//     padding: "24px",
//     borderRadius: "40px",
//     boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
//   },
//   displayArea: {
//     textAlign: "right",
//     marginBottom: "24px",
//     padding: "0 8px",
//   },
//   history: {
//     color: "#64748b",
//     fontSize: "14px",
//     height: "20px",
//   },
//   currentInput: {
//     color: "#f8fafc",
//     fontSize: "42px",
//     fontWeight: "300",
//     overflow: "hidden",
//     textOverflow: "ellipsis",
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(4, 1fr)",
//     gap: "12px",
//     marginBottom: "12px",
//   },
//   btn: {
//     height: "60px",
//     borderRadius: "16px",
//     border: "none",
//     backgroundColor: "rgba(51, 65, 85, 0.4)",
//     color: "#e2e8f0",
//     fontSize: "20px",
//     fontWeight: "500",
//     cursor: "pointer",
//     transition: "all 0.2s",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   btnAction: {
//     backgroundColor: "rgba(51, 65, 85, 0.8)",
//   },
//   btnEqual: {
//     gridColumn: "span 2",
//     backgroundColor: "#2563eb",
//     color: "white",
//   },
//   handle: {
//     width: "40px",
//     height: "4px",
//     backgroundColor: "#334155",
//     borderRadius: "2px",
//     margin: "12px auto 0",
//   }
// };






import React, { useState } from "react";

/**
 * A sleek, modern calculator using standard CSS-in-JS.
 * No external CSS frameworks required.
 */
export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    const operators = ["+", "-", "*", "/"];
    if (operators.includes(value) && operators.includes(input.slice(-1))) {
      setInput(input.slice(0, -1) + value);
      return;
    }
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
    setResult("");
  };

  const deleteLast = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const calculateResult = () => {
    try {
      if (!input) return;
      const sanitizedInput = input.replace(/[+\-*/]$/, "");
      // eslint-disable-next-line no-new-func
      const calc = new Function(`return ${sanitizedInput}`)();
      setResult(calc.toString());
      setInput(calc.toString());
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header Title */}
        <h1 style={styles.title}>Calculator</h1>

        {/* Display */}
        <div style={styles.displayArea}>
          <div style={styles.history}>{result && `Ans: ${result}`}</div>
          <div style={styles.currentInput}>{input || "0"}</div>
        </div>

        {/* Action Row */}
        <div style={styles.grid}>
          <button onClick={clearInput} style={{ ...styles.btn, ...styles.btnAction, color: "#ff5f56" }}>C</button>
          <button onClick={deleteLast} style={{ ...styles.btn, ...styles.btnAction }}>⌫</button>
          <button onClick={calculateResult} style={{ ...styles.btn, ...styles.btnEqual }}>=</button>
        </div>

        {/* Keypad */}
        <div style={styles.grid}>
          {["7", "8", "9", "/"].map((char) => (
            <button key={char} onClick={() => handleClick(char)} style={char === "/" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
          ))}
          {["4", "5", "6", "*"].map((char) => (
            <button key={char} onClick={() => handleClick(char)} style={char === "*" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
          ))}
          {["1", "2", "3", "-"].map((char) => (
            <button key={char} onClick={() => handleClick(char)} style={char === "-" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
          ))}
          {["0", ".", "+"].map((char) => (
            <button key={char} onClick={() => handleClick(char)} style={char === "+" ? {...styles.btn, color: "#3b82f6"} : styles.btn}>{char}</button>
          ))}
        </div>
        
        <div style={styles.handle}></div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f172a",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "320px",
    backgroundColor: "rgba(30, 41, 59, 0.8)",
    backdropFilter: "blur(10px)",
    border: "1px solid #334155",
    padding: "24px",
    borderRadius: "40px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
  },
  title: {
    color: "#f8fafc",
    fontSize: "18px",
    fontWeight: "600",
    textAlign: "center",
    marginTop: "0",
    marginBottom: "20px",
    opacity: "0.8",
    letterSpacing: "0.5px",
  },
  displayArea: {
    textAlign: "right",
    marginBottom: "24px",
    padding: "0 8px",
  },
  history: {
    color: "#64748b",
    fontSize: "14px",
    height: "20px",
  },
  currentInput: {
    color: "#f8fafc",
    fontSize: "42px",
    fontWeight: "300",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
    marginBottom: "12px",
  },
  btn: {
    height: "60px",
    borderRadius: "16px",
    border: "none",
    backgroundColor: "rgba(51, 65, 85, 0.4)",
    color: "#e2e8f0",
    fontSize: "20px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  btnAction: {
    backgroundColor: "rgba(51, 65, 85, 0.8)",
  },
  btnEqual: {
    gridColumn: "span 2",
    backgroundColor: "#2563eb",
    color: "white",
  },
  handle: {
    width: "40px",
    height: "4px",
    backgroundColor: "#334155",
    borderRadius: "2px",
    margin: "12px auto 0",
  }
};