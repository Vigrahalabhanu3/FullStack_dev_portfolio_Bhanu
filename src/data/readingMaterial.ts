export interface ReadingBlock { type: string; text?: string; rows?: string[][]; items?: string[]; }
export interface ReadingPage { title: string; blocks: ReadingBlock[]; }
export const readingMaterial: ReadingPage[] = [
  {
    "title": "Guide overview",
    "blocks": [
      {
        "type": "paragraph",
        "text": "READING MATERIAL"
      },
      {
        "type": "heading",
        "text": "Full Stack Web Development"
      },
      {
        "type": "paragraph",
        "text": "From HTML, CSS and JavaScript in the browser to React, Node.js, Express and MongoDB on the server."
      },
      {
        "type": "tags",
        "text": "HTML5|CSS|JavaScript|Bootstrap|React|Node.js|npm|Express|MongoDB|Git"
      },
      {
        "type": "paragraph",
        "text": "A full-stack developer builds both the front end (HTML, CSS, JavaScript, React) that runs in the browser and the back end (Node.js, Express, MongoDB) that runs on the server."
      },
      {
        "type": "paragraph",
        "text": "Inside this guide"
      },
      {
        "type": "heading",
        "text": "HTML"
      },
      {
        "type": "paragraph",
        "text": "Block vs inline, formatting tags, lists"
      },
      {
        "type": "heading",
        "text": "CSS"
      },
      {
        "type": "paragraph",
        "text": "Margin shorthand, units, Bootstrap classes"
      },
      {
        "type": "heading",
        "text": "JavaScript fundamentals"
      },
      {
        "type": "paragraph",
        "text": "var/let/const, equality, coercion, Math"
      },
      {
        "type": "heading",
        "text": "JavaScript strings, arrays and JSON"
      },
      {
        "type": "paragraph",
        "text": "split, includes, splice, JSON.stringify"
      },
      {
        "type": "heading",
        "text": "React"
      },
      {
        "type": "paragraph",
        "text": "Components, props, useState, context"
      },
      {
        "type": "heading",
        "text": "Node.js, npm and Express"
      },
      {
        "type": "paragraph",
        "text": "npm, dependencies, Express, middleware"
      },
      {
        "type": "heading",
        "text": "Deployment with Git and Heroku"
      },
      {
        "type": "paragraph",
        "text": "Heroku remotes and git remote -v"
      },
      {
        "type": "heading",
        "text": "MongoDB with Mongoose"
      },
      {
        "type": "paragraph",
        "text": "connect, models, queries, deleteOne"
      },
      {
        "type": "heading",
        "text": "Password hashing with bcrypt"
      },
      {
        "type": "paragraph",
        "text": "Salting, sync vs async, genSalt + hash"
      },
      {
        "type": "tags",
        "text": "Key idea|Remember|Watch out|Example|Pro tip|Did you know?"
      }
    ]
  },
  {
    "title": "HTML",
    "blocks": [
      {
        "type": "heading",
        "text": "HTML"
      },
      {
        "type": "paragraph",
        "text": "HTML gives a web page its structure and meaning; every element is either block-level or inline."
      },
      {
        "type": "heading",
        "text": "Block-level vs inline elements"
      },
      {
        "type": "table",
        "rows": [
          [
            "Block-level",
            "Inline"
          ],
          [
            "Always starts on a new line",
            "Does not start on a new line — flows within the text"
          ],
          [
            "Takes the full width available",
            "Takes only as much width as necessary"
          ],
          [
            "Browsers add margin before and after many block elements (e.g. <p>, headings)",
            "No vertical margin by default"
          ],
          [
            "<div> <p> <h1>–<h6> <ul> <ol> <li> <table> <form>",
            "<span> <a> <em> <strong> <img> <sub> <sup>"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Text-formatting and semantic tags"
      },
      {
        "type": "table",
        "rows": [
          [
            "Tag",
            "Looks like",
            "Meaning"
          ],
          [
            "<em>",
            "italic",
            "Emphasised text — semantic stress on a word"
          ],
          [
            "<strong>",
            "bold",
            "Strong importance"
          ],
          [
            "<i>",
            "italic",
            "Different voice or term, no extra importance"
          ],
          [
            "<b>",
            "bold",
            "Draws attention, no extra importance"
          ],
          [
            "<sub>",
            "CO2",
            "Subscript — below the line (chemical formulas)"
          ],
          [
            "<sup>",
            "x²",
            "Superscript — above the line (powers, footnotes)"
          ],
          [
            "<del>",
            "deleted",
            "Deleted text — struck through"
          ],
          [
            "<ins>",
            "inserted",
            "Inserted text — underlined"
          ],
          [
            "<mark>",
            "marked",
            "Highlighted text"
          ]
        ]
      },
      {
        "type": "note",
        "text": "How this renders"
      },
      {
        "type": "code",
        "text": "<h2>Html Tags</h2>\n<p>CO<sub>2</sub></p>\n<p>Hello <del>people</del><ins>world</ins></p>\n<p>x<sup>2</sup></p>"
      },
      {
        "type": "paragraph",
        "text": "Output: an h2-size heading \"Html Tags\", then CO2, then \"Hello people world\", then x2. Headings run from <h1> (largest) to <h6> (smallest)."
      }
    ]
  },
  {
    "title": "HTML lists & CSS spacing",
    "blocks": [
      {
        "type": "heading",
        "text": "Lists"
      },
      {
        "type": "paragraph",
        "text": "<ol> = ordered (numbered) list; <ul> = unordered (bulleted) list; <li> = each item."
      },
      {
        "type": "paragraph",
        "text": "Change the numbering: <ol start=\"50\"> — the whole list starts at 50."
      },
      {
        "type": "paragraph",
        "text": "<li value=\"50\"> — that item becomes 50 and the next items continue 51, 52… ( value belongs on <li> , not on <ol> ). <ol type=\"A\"> , \"a\" , \"I\" , \"i\" , \"1\" — letter or roman numbering; reversed counts down."
      },
      {
        "type": "paragraph",
        "text": "Change bullet shape: type=\"square\" , \"circle\" or \"disc\" on <ul> or on each <li> (an older attribute browsers still render). The modern way is CSS: ul { list-style-type: square; } ."
      },
      {
        "type": "code",
        "text": "<ol>\n    <li value=\"50\">A</li>         <!-- 50 -->\n    <li>B</li>                    <!-- 51 -->\n    <li>C</li>                    <!-- 52 -->\n</ol>\n<ul>\n    <li type=\"square\">D</li>\n    <li type=\"square\">E</li>\n    <li type=\"square\">F</li>\n</ul>"
      },
      {
        "type": "note",
        "text": "Watch out"
      },
      {
        "type": "paragraph",
        "text": "type on one <li> changes only that item's bullet."
      },
      {
        "type": "paragraph",
        "text": "value=\"square\" on <ul> does nothing — value is not a bullet attribute."
      },
      {
        "type": "paragraph",
        "text": "<ol value=\"50\"> does nothing — use start on <ol> , or value on <li> ."
      },
      {
        "type": "heading",
        "text": "CSS"
      },
      {
        "type": "paragraph",
        "text": "CSS controls how elements look — spacing, size, colour and layout."
      },
      {
        "type": "heading",
        "text": "Margin and padding shorthand"
      },
      {
        "type": "paragraph",
        "text": "Values are read clockwise from the top: top → right → bottom → left."
      },
      {
        "type": "table",
        "rows": [
          [
            "Shorthand",
            "Top",
            "Right",
            "Bottom",
            "Left"
          ],
          [
            "margin: 25px;",
            "25",
            "25",
            "25",
            "25"
          ],
          [
            "margin: 25px 50px;",
            "25",
            "50",
            "25",
            "50"
          ],
          [
            "margin: 25px 50px 75px;",
            "25",
            "50",
            "75",
            "50"
          ],
          [
            "margin: 25px 50px 75px 100px;",
            "25",
            "50",
            "75",
            "100"
          ]
        ]
      }
    ]
  },
  {
    "title": "CSS units & JavaScript",
    "blocks": [
      {
        "type": "note",
        "text": "Remember"
      },
      {
        "type": "paragraph",
        "text": "2 values: first = top and bottom, second = left and right. 3 values: first = top, second = left and right, third = bottom. Padding follows exactly the same rules."
      },
      {
        "type": "heading",
        "text": "CSS length units"
      },
      {
        "type": "table",
        "rows": [
          [
            "Unit",
            "Relative to"
          ],
          [
            "px",
            "Absolute pixels"
          ],
          [
            "em",
            "Font-size of the parent / current element"
          ],
          [
            "rem",
            "Font-size of the root element ( <html> ) — \"root em\""
          ],
          [
            "%",
            "The parent element's size"
          ],
          [
            "vh / vw",
            "1% of the viewport's height / width"
          ],
          [
            "ch",
            "Width of the \"0\" character in the current font"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Bootstrap utility classes"
      },
      {
        "type": "paragraph",
        "text": "Bootstrap is a CSS framework of ready-made classes. Breakpoints (screen sizes): sm small, md medium, lg large, xl extra large, xxl . Text alignment: text-left , text-center , text-right ; responsive form text-{breakpoint}- {alignment} ."
      },
      {
        "type": "paragraph",
        "text": "text-xl-left = left-align on extra-large screens and above. Order is always text → size → alignment. Bootstrap 5 renamed left/right to start/end ( text-xl-start ). Other common classes: container , row , col-md-6 (grid), btn btn-primary , m-3 / p-2 (margin/padding), d-none (hide)."
      },
      {
        "type": "heading",
        "text": "JavaScript fundamentals"
      },
      {
        "type": "paragraph",
        "text": "JavaScript adds logic and interactivity; most surprises come from variable scope rules and automatic type conversion."
      },
      {
        "type": "note",
        "text": "Did you know?"
      },
      {
        "type": "paragraph",
        "text": "JavaScript was created by Brendan Eich at Netscape in 1995 — the first version was written in about 10 days. Despite the name, it is not related to Java."
      }
    ]
  },
  {
    "title": "JavaScript variables & equality",
    "blocks": [
      {
        "type": "heading",
        "text": "Declaring variables"
      },
      {
        "type": "table",
        "rows": [
          [
            "Keyword",
            "Re-declare in same scope?",
            "Re-assign?",
            "Scope"
          ],
          [
            "var",
            "Yes — no error",
            "Yes",
            "Function"
          ],
          [
            "let",
            "No — SyntaxError: Identifier has already been declared",
            "Yes",
            "Block { }"
          ],
          [
            "const",
            "No",
            "No",
            "Block"
          ]
        ]
      },
      {
        "type": "code",
        "text": "var x = \"Jake\"; console.log(x);              // Jake\nvar x = \"Jhon\"; console.log(x);              // Jhon   (var allows re-declaring)"
      },
      {
        "type": "heading",
        "text": "Comments"
      },
      {
        "type": "paragraph",
        "text": "Single line: // comment . Multi-line: /* comment */ — so /** … **/ is also valid. // #text is fine — everything after // is ignored."
      },
      {
        "type": "note",
        "text": "Watch out"
      },
      {
        "type": "paragraph",
        "text": "# comment is not a JavaScript comment (that is Python) — it causes a SyntaxError."
      },
      {
        "type": "heading",
        "text": "Equality operators"
      },
      {
        "type": "table",
        "rows": [
          [
            "Expression",
            "Result",
            "Why"
          ],
          [
            "5 == 5",
            "true",
            "Same value"
          ],
          [
            "5 === 5",
            "true",
            "Same value and type"
          ],
          [
            "5 == '5'",
            "true",
            "== converts the string to a number first"
          ],
          [
            "5 === '5'",
            "false",
            "=== checks type: number ≠ string"
          ],
          [
            "5 === 5.0",
            "true",
            "JavaScript has one number type, so 5 and 5.0 are identical"
          ]
        ]
      },
      {
        "type": "note",
        "text": "Pro tip"
      },
      {
        "type": "paragraph",
        "text": "Always prefer === (strict equality) — it never converts types behind your back."
      },
      {
        "type": "heading",
        "text": "The + operator and type coercion"
      },
      {
        "type": "paragraph",
        "text": "If either side of + is a string, it joins (concatenates): \"5\" + \"5\" → \"55\" , 5 + \"5\" → \"55\" , \"10\" + \"0\" → \"100\" ."
      },
      {
        "type": "paragraph",
        "text": "Unary plus converts a string to a number: +\"5\" + 5 → 10 . ( Number(\"5\") and parseInt(\"5\") do the same.) - , * , / always convert to numbers: \"6\" * \"2\" → 12 ."
      }
    ]
  },
  {
    "title": "JavaScript operators & functions",
    "blocks": [
      {
        "type": "heading",
        "text": "Arithmetic and logical operators"
      },
      {
        "type": "paragraph",
        "text": "+ - * / % and ** (exponent): 6 * 2 → 12, 6 / 2 → 3, 6 ** 2 → 36, 7 % 2 → 1."
      },
      {
        "type": "paragraph",
        "text": "There is no // integer division in JavaScript — // starts a comment. Use Math.floor(a / b) . Logical: && (and), || (or), ! (not). && is evaluated before || ."
      },
      {
        "type": "heading",
        "text": "The Math object"
      },
      {
        "type": "table",
        "rows": [
          [
            "Expression",
            "Result"
          ],
          [
            "Math.PI",
            "3.14159… (capitals matter: Math.pi and Math.Pi are undefined)"
          ],
          [
            "Math.sqrt(4)",
            "2"
          ],
          [
            "Math.sqrt(4.0)",
            "2 (JavaScript prints whole numbers without .0)"
          ],
          [
            "Math.sqrt(-25/-1)",
            "5 (−25 ÷ −1 = 25)"
          ],
          [
            "Math.sqrt(-4)",
            "NaN — Not a Number (never null)"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Area of a circle: Math.PI * r * r or Math.PI * r ** 2 . Others: Math.round , Math.floor , Math.ceil , Math.max , Math.min , Math.random , Math.pow ."
      },
      {
        "type": "heading",
        "text": "Functions calling functions"
      },
      {
        "type": "code",
        "text": "function A(x, y) { console.log(x + y); console.log(x - y); }\nfunction B(x, y) { console.log(x * y); console.log(x / y); }\nfunction C(a, b) { A(a, b); B(a, b); }\nC(6, 2);   // 8, 4, 12, 3"
      },
      {
        "type": "heading",
        "text": "Example: leap-year logic"
      },
      {
        "type": "paragraph",
        "text": "A year is a leap year if it is divisible by 4 and not by 100, or it is divisible by 400."
      },
      {
        "type": "code",
        "text": "if ((year % 4 == 0) && (year % 100 != 0) || (year % 400 == 0)) {\n  console.log(year + ' is a leap year');\n} else {\n    console.log(year + ' is not a leap year');\n}\n// 2020 → leap        2022 → not leap        1900 → not leap    2000 → leap"
      }
    ]
  },
  {
    "title": "Strings & arrays",
    "blocks": [
      {
        "type": "heading",
        "text": "JavaScript strings, arrays and JSON"
      },
      {
        "type": "paragraph",
        "text": "Strings and arrays have built-in methods for searching and changing data, and JSON is the text format used to send objects between browser and server."
      },
      {
        "type": "heading",
        "text": "Useful string methods"
      },
      {
        "type": "paragraph",
        "text": "s.split(\"\") → array of single characters; s.split(\" \") → array of words."
      },
      {
        "type": "paragraph",
        "text": "s.includes(sub) → true if sub occurs in s . \"aeiou\".includes(ch) checks whether ch is a vowel. s.toUpperCase() , s.toLowerCase() , s.trim() , s.length , s.replace(a, b) ."
      },
      {
        "type": "heading",
        "text": "Example: replace every vowel with #"
      },
      {
        "type": "code",
        "text": "const s = \"The way to get started\";\nconst arr = s.split(\"\");\nfor (let i = 0; i < arr.length; i++) {\n    if (\"aeiou\".includes(arr[i])) {\n        arr[i] = \"#\";\n    }\n}\nconsole.log(arr);         // ['T','h','#',' ','w','#','y', ...]"
      },
      {
        "type": "note",
        "text": "Three common mistakes"
      },
      {
        "type": "paragraph",
        "text": "ch == ('a' || 'e' || 'i') — ('a' || 'e' || …) evaluates to just 'a' , so only \"a\" is replaced. ch == 'a' || 'e' || 'i' — 'e' on its own is always truthy, so every character is replaced."
      },
      {
        "type": "paragraph",
        "text": "ch in \"aeiou\" — in JavaScript in checks object keys, not characters; on a string it throws a TypeError. (This works in Python, not JS.)"
      },
      {
        "type": "heading",
        "text": "Array methods"
      },
      {
        "type": "paragraph",
        "text": "push / pop (end), unshift / shift (start), slice(start, end) (copy part, original unchanged), indexOf , includes , join , map , filter , forEach ."
      },
      {
        "type": "paragraph",
        "text": "splice(start, deleteCount, item1, item2, …) changes the array in place: removes deleteCount items from start , then inserts the new items there."
      },
      {
        "type": "code",
        "text": "var arr = [\"E\", \"F\", \"C\", \"D\"];\narr.splice(0, 2, \"A\", \"B\");             // remove E, F at index 0; insert A, B\nconsole.log(arr);                       // [ 'A', 'B', 'C', 'D' ]"
      }
    ]
  },
  {
    "title": "JSON & React components",
    "blocks": [
      {
        "type": "heading",
        "text": "JSON"
      },
      {
        "type": "table",
        "rows": [
          [
            "Method",
            "Converts",
            "Used when"
          ],
          [
            "JSON.stringify(obj)",
            "Object → JSON string",
            "Sending data to a web server (it must be a string)"
          ],
          [
            "JSON.parse(text)",
            "JSON string → object",
            "Receiving data from a server"
          ]
        ]
      },
      {
        "type": "code",
        "text": "const o1 = {a: \"A\", b: 2, c: \"C\"};\nconst jsonn = JSON.stringify(o1);              // '{\"a\":\"A\",\"b\":2,\"c\":\"C\"}'\ndocument.getElementById(\"f1\").innerHTML = jsonn;"
      },
      {
        "type": "note",
        "text": "Watch out"
      },
      {
        "type": "paragraph",
        "text": "JSON.stringify('o1') (in quotes) only converts the literal text \"o1\", not the object. There is no JSON.transform() ."
      },
      {
        "type": "heading",
        "text": "React"
      },
      {
        "type": "paragraph",
        "text": "React builds user interfaces from components; the screen updates only when state or props change, and data flows one way, from parent to child."
      },
      {
        "type": "note",
        "text": "Did you know?"
      },
      {
        "type": "paragraph",
        "text": "React was created at Facebook and released as open source in 2013. It is now maintained by Meta and a large open-source community."
      },
      {
        "type": "heading",
        "text": "Components, props and JSX"
      },
      {
        "type": "paragraph",
        "text": "A component is a function (or class) that returns JSX — HTML-like syntax describing what should appear on screen. Component names must start with a capital letter ( Greet , not greet ). Lowercase tags are treated as plain HTML elements. Props are the attributes passed to a component, read as props.name . They are read-only inside the child. JSX tags must be properly closed and matched ( <h2>…</h2> , not <h1>…</h2> ); use className instead of class ."
      },
      {
        "type": "code",
        "text": "function Greet(props) {\n    return <h2>Hello, {props.name}</h2>;\n}\nconst root = ReactDOM.createRoot(document.getElementById('root'));\nroot.render(<Greet name=\"Jhon\" />);    // shows: Hello, Jhon"
      },
      {
        "type": "paragraph",
        "text": "ReactDOM.createRoot(domNode) creates the root; root.render(element) displays the element. ( ReactDOM.make does not exist.)"
      }
    ]
  },
  {
    "title": "React state & context",
    "blocks": [
      {
        "type": "paragraph",
        "text": "render() method: in a class component, render() returns the React element — a description of what you want to see on screen. Function components simply return JSX."
      },
      {
        "type": "heading",
        "text": "State and the useState hook"
      },
      {
        "type": "code",
        "text": "import { useState } from \"react\";\nfunction FavoriteColor() {\n    const [color, setColor] = useState(\"\");   // array destructuring\n    return <button onClick={() => setColor(\"red\")}>{color}</button>;\n}"
      },
      {
        "type": "paragraph",
        "text": "useState(initialValue) returns an array [currentValue, setterFunction] — use square brackets [ ] , not { } . Calling the setter ( setColor ) updates the state and re-renders the component. Hooks rule: call them only at the top level of a function component (not in loops or conditions)."
      },
      {
        "type": "note",
        "text": "A plain variable does not re-render the UI"
      },
      {
        "type": "paragraph",
        "text": "If a click handler does count = 5 on a normal let count = 4 , the variable changes in memory, but React does not re-render — the screen still shows 4. Use const [count, setCount] = useState(4) and call setCount(5) ."
      },
      {
        "type": "heading",
        "text": "Data flow in React"
      },
      {
        "type": "list",
        "items": [
          "State — Lives in a parent component",
          "Props — Passed down to view and children",
          "Action — User event in the view (click)",
          "Update — Setter changes state → re-render React uses one-way (unidirectional) data flow, not two-way / bi-directional binding. State is passed down to the view and to child components as props. Actions (events like clicks) are triggered from the view and can update the state through setter functions; the new state then flows down again."
        ]
      },
      {
        "type": "heading",
        "text": "Context and useContext"
      },
      {
        "type": "paragraph",
        "text": "Context shares data (theme, logged-in user) with deep children without passing props through every level. const ThemeContext = React.createContext(\"light\"); creates a context object."
      },
      {
        "type": "paragraph",
        "text": "<ThemeContext.Provider value=\"dark\">…</ThemeContext.Provider> supplies a value."
      },
      {
        "type": "paragraph",
        "text": "const theme = useContext(ThemeContext); — the argument to useContext is the context object itself (not the Provider or Consumer)."
      }
    ]
  },
  {
    "title": "Node.js, npm & Express",
    "blocks": [
      {
        "type": "heading",
        "text": "Node.js, npm and Express"
      },
      {
        "type": "paragraph",
        "text": "Node.js runs JavaScript on the server, npm installs its packages, and Express is the most common framework for building Node web servers and APIs."
      },
      {
        "type": "heading",
        "text": "npm commands"
      },
      {
        "type": "table",
        "rows": [
          [
            "Command",
            "Effect"
          ],
          [
            "npm init -y",
            "Create package.json"
          ],
          [
            "npm install express",
            "Install locally into node_modules ; add to dependencies"
          ],
          [
            "npm install -g nodemon",
            "Install globally (on the system path) — -g = global"
          ],
          [
            "npm install --save-dev jest (or -D )",
            "Install as a devDependency"
          ],
          [
            "npm run <script>",
            "Run a script defined in package.json"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "nodemon restarts a Node app automatically whenever a file changes — handy during development."
      },
      {
        "type": "heading",
        "text": "Types of dependencies in package.json"
      },
      {
        "type": "table",
        "rows": [
          [
            "Type",
            "Meaning"
          ],
          [
            "dependencies",
            "Needed for the app to run in production (e.g. express )"
          ],
          [
            "devDependencies",
            "Needed only during development or release (testing, building, linting); not installed transitively — people who install your package do not get them"
          ],
          [
            "peerDependencies",
            "Packages your package expects the host project to already provide (a React plugin needs react )"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "A basic Express server"
      },
      {
        "type": "code",
        "text": "const express = require('express'); // CommonJS import\nconst demo_app = express(); // create the app\nconst port = 2800;\n\ndemo_app.get('/', (req, res) => { // route for the root URL\n  res.send('Good Day!');\n});\n\ndemo_app.listen(port, () => { // start the server\n  console.log(`demo_app listening on port ${port}`);\n});"
      },
      {
        "type": "paragraph",
        "text": "Import with require('express') (or import express from 'express' in ES modules — lowercase, quoted package name)."
      }
    ]
  },
  {
    "title": "Middleware & deployment",
    "blocks": [
      {
        "type": "paragraph",
        "text": "express() creates the app; app.get(path, handler) defines a GET route; app.listen(port) starts listening. Any path with no matching route automatically gets 404 Not Found from Express. req = request object (params, query, body); res = response object ( res.send , res.json , res.status )."
      },
      {
        "type": "heading",
        "text": "Middleware"
      },
      {
        "type": "note",
        "text": "Key idea"
      },
      {
        "type": "paragraph",
        "text": "Middleware functions have access to the request object ( req ), the response object ( res ) and the next function in an application's request–response cycle. They can run code, change req / res , end the cycle, or call next() to pass control on."
      },
      {
        "type": "code",
        "text": "app.use(express.json());                     // built-in middleware: parse JSON bodies\napp.use((req, res, next) => {                // custom middleware: log each request\n    console.log(req.method, req.url);\n    next();\n});"
      },
      {
        "type": "note",
        "text": "Did you know?"
      },
      {
        "type": "paragraph",
        "text": "Node.js was created by Ryan Dahl in 2009. It runs on Google's V8 JavaScript engine — the same engine inside Chrome."
      },
      {
        "type": "heading",
        "text": "Deployment with Git and Heroku"
      },
      {
        "type": "paragraph",
        "text": "Heroku deploys an app from a Git repository: creating the app adds a Git remote named heroku , and pushing to it deploys the code."
      },
      {
        "type": "heading",
        "text": "Typical flow"
      },
      {
        "type": "list",
        "items": [
          "heroku login — sign in to the Heroku CLI.",
          "heroku create -a example-app — create the app; this also adds a Git remote called heroku.",
          "git remote -v — list remotes with their URLs ( -v = verbose) to confirm the heroku remote exists.",
          "git push heroku main — deploy the code.",
          "heroku logs --tail — watch the logs; heroku open — open the app in the browser."
        ]
      }
    ]
  },
  {
    "title": "Git & MongoDB",
    "blocks": [
      {
        "type": "heading",
        "text": "Git remote commands"
      },
      {
        "type": "table",
        "rows": [
          [
            "Command",
            "Does"
          ],
          [
            "git remote -v",
            "Show remotes with fetch and push URLs"
          ],
          [
            "git remote add <name> <url>",
            "Add a remote"
          ],
          [
            "git remote remove <name>",
            "Remove a remote"
          ],
          [
            "heroku git:remote -a example-app",
            "Add the heroku remote to an existing repo"
          ],
          [
            "git push <remote> <branch>",
            "Push code to a remote"
          ]
        ]
      },
      {
        "type": "note",
        "text": "Watch out"
      },
      {
        "type": "paragraph",
        "text": "There is no git remote push , git remote -details or git heroku push ."
      },
      {
        "type": "heading",
        "text": "MongoDB with Mongoose"
      },
      {
        "type": "paragraph",
        "text": "Mongoose connects a Node app to MongoDB and lets you define models; every query and every save() is a separate trip to the database."
      },
      {
        "type": "note",
        "text": "Did you know?"
      },
      {
        "type": "paragraph",
        "text": "The name MongoDB comes from \"humongous\" — it was designed to store huge amounts of data as flexible JSON-like documents."
      },
      {
        "type": "heading",
        "text": "Connecting"
      },
      {
        "type": "list",
        "items": [
          "Import — require mongoose",
          "Connect — connect(URI)",
          "Schema — Define fields",
          "Model — model('User', …)",
          "Query — find, save, delete"
        ]
      },
      {
        "type": "code",
        "text": "const mongoose = require('mongoose');                          // 1. import\nmongoose.connect('mongodb://URI');                             // 2. connect\n// older callback style:\n// mongoose.connect('mongodb://URI', function (err) { if (err) throw err; });\nconst userSchema = new mongoose.Schema({ name: String }); // 3. schema\nconst User = mongoose.model('User', userSchema);               // 4. model"
      }
    ]
  },
  {
    "title": "Database queries & password hashing",
    "blocks": [
      {
        "type": "heading",
        "text": "Reading and writing documents"
      },
      {
        "type": "table",
        "rows": [
          [
            "Method",
            "What it does"
          ],
          [
            "Model.find(filter)",
            "All matching documents (array)"
          ],
          [
            "Model.findOne(filter)",
            "First matching document"
          ],
          [
            "Model.findById(id)",
            "Document by _id"
          ],
          [
            "Model.create(obj) / new Model(obj).save()",
            "Insert a document"
          ],
          [
            "doc.save()",
            "Save changes made to a loaded document"
          ],
          [
            "Model.updateOne(filter, update)",
            "Update the first match"
          ],
          [
            "Model.deleteOne(filter)",
            "Delete the first matching document; returns an object with deletedCount"
          ],
          [
            "Model.deleteMany(filter)",
            "Delete all matching documents; also returns deletedCount"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "There is no deleteSome , deleteAll or deleteAny . ( mongoose.await does not exist either.)"
      },
      {
        "type": "heading",
        "text": "Counting database calls"
      },
      {
        "type": "code",
        "text": "const demo = await Completed.findOne(info);          // call 1: read\ndemo.slug = 'something-else';                        // in memory only, no DB call\nawait demo.save();                                   // call 2: write"
      },
      {
        "type": "note",
        "text": "Key idea"
      },
      {
        "type": "paragraph",
        "text": "That is two database calls. Changing a field on a loaded document does not touch the database until save() . To do it in one call: await Completed.updateOne(info, { slug: 'something-else' });"
      },
      {
        "type": "heading",
        "text": "Password hashing with bcrypt"
      },
      {
        "type": "paragraph",
        "text": "Passwords are never stored as plain text: bcrypt adds a random salt and hashes the result, and on a server you should use its async functions."
      },
      {
        "type": "heading",
        "text": "Key ideas"
      },
      {
        "type": "paragraph",
        "text": "Hashing turns a password into a fixed-length string that cannot be reversed. Salting protects stored passwords by adding a random string — commonly described as 32 or more characters — to the password before hashing. Identical passwords then get different hashes, which defeats pre-computed (rainbow-table) attacks. Salt rounds (cost factor): saltRounds = 10 means 2¹⁰ rounds of work. Higher = slower = harder to brute-force."
      }
    ]
  },
  {
    "title": "Password hashing with bcrypt",
    "blocks": [
      {
        "type": "paragraph",
        "text": "bcrypt stores the salt inside the hash string, so you never store it separately."
      },
      {
        "type": "heading",
        "text": "Sync vs async"
      },
      {
        "type": "table",
        "rows": [
          [
            "",
            "Sync ( hashSync , compareSync )",
            "Async ( genSalt , hash , compare )"
          ],
          [
            "Blocks the event loop?",
            "Yes — CPU-heavy work freezes the server",
            "No — runs on a thread pool"
          ],
          [
            "Use it in",
            "Simple scripts",
            "Servers (recommended)"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Async: generate salt and hash in separate calls"
      },
      {
        "type": "code",
        "text": "const bcrypt = require('bcrypt');\nconst saltRounds = 10;"
      },
      {
        "type": "code",
        "text": "bcrypt.genSalt(saltRounds, function (err, salt) {              // 1. make the salt\n  bcrypt.hash(myPlaintextPassword, salt, function (err, hash) { // 2. hash with it\n      // store hash in your password DB\n  });\n});"
      },
      {
        "type": "code",
        "text": "// or let bcrypt create the salt for you:\nbcrypt.hash(myPlaintextPassword, saltRounds, function (err, hash) { /* store */ });"
      },
      {
        "type": "note",
        "text": "Remember"
      },
      {
        "type": "paragraph",
        "text": "Order matters: genSalt(rounds, cb) first, then hash(password, salt, cb) ."
      },
      {
        "type": "heading",
        "text": "Sync: auto-generate a salt and hash in one line"
      },
      {
        "type": "code",
        "text": "const hash = bcrypt.hashSync(myPlaintextPassword, saltRounds);"
      },
      {
        "type": "heading",
        "text": "Checking a password at login"
      },
      {
        "type": "paragraph",
        "text": "compare / compareSync check a password against a stored hash; they do not create one."
      },
      {
        "type": "code",
        "text": "bcrypt.compare(enteredPassword, storedHash, function (err, result) {\n  // result === true if the password matches\n});\n// sync version: bcrypt.compareSync(enteredPassword, storedHash)"
      }
    ]
  }
];
