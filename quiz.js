const questions = [
	// HTML (20 Questions)
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"], correct: 0, category: "HTML", difficulty: "Easy" },
  { q: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<script>", "<style>", "<link>"], correct: 2, category: "HTML", difficulty: "Easy" },
  { q: "Which is the correct HTML element for the largest heading?", options: ["<heading>", "<h6>", "<head>", "<h1>"], correct: 3, category: "HTML", difficulty: "Easy" },
  { q: "What is the correct HTML for creating a hyperlink?", options: ["<a>http://google.com</a>", "<a href='http://google.com'>Google</a>", "<a name='http://google.com'>Google</a>", "<a url='http://google.com'>Google</a>"], correct: 1, category: "HTML", difficulty: "Easy" },
  { q: "Which character is used to indicate an end tag?", options: ["*", "<", "/", "^"], correct: 2, category: "HTML", difficulty: "Easy" },
  { q: "How can you make a numbered list?", options: ["<ul>", "<list>", "<ol>", "<dl>"], correct: 2, category: "HTML", difficulty: "Easy" },
  { q: "How can you make a bulleted list?", options: ["<ol>", "<ul>", "<list>", "<dl>"], correct: 1, category: "HTML", difficulty: "Easy" },
  { q: "What is the correct HTML for making a checkbox?", options: ["<input type='check'>", "<check>", "<checkbox>", "<input type='checkbox'>"], correct: 3, category: "HTML", difficulty: "Easy" },
  { q: "What is the correct HTML for making a text input field?", options: ["<input type='textfield'>", "<input type='text'>", "<textinput>", "<textfield>"], correct: 1, category: "HTML", difficulty: "Easy" },
  { q: "What is the correct HTML for making a drop-down list?", options: ["<list>", "<input type='dropdown'>", "<select>", "<input type='list'>"], correct: 2, category: "HTML", difficulty: "Medium" },
  { q: "What is the correct HTML for making a text area?", options: ["<input type='textarea'>", "<textarea>", "<input type='textbox'>", "<text>"], correct: 1, category: "HTML", difficulty: "Medium" },
  { q: "Which HTML element is used to specify a footer for a document or section?", options: ["<section>", "<bottom>", "<footer>", "<aside>"], correct: 2, category: "HTML", difficulty: "Medium" },
  { q: "In HTML, which attribute is used to specify an alternate text for an image, if the image cannot be displayed?", options: ["title", "src", "alt", "longdesc"], correct: 2, category: "HTML", difficulty: "Medium" },
  { q: "Which HTML element defines navigation links?", options: ["<nav>", "<navigate>", "<bar>", "<links>"], correct: 0, category: "HTML", difficulty: "Medium" },
  { q: "What is the correct HTML element for playing video files?", options: ["<media>", "<video>", "<movie>", "<play>"], correct: 1, category: "HTML", difficulty: "Medium" },
  { q: "What is the correct HTML element for playing audio files?", options: ["<audio>", "<sound>", "<music>", "<play>"], correct: 0, category: "HTML", difficulty: "Medium" },
  { q: "The HTML <canvas> element is used to:", options: ["display database records", "create draggable elements", "draw graphics, via scripting", "manipulate data in MySQL"], correct: 2, category: "HTML", difficulty: "Hard" },
  { q: "Which HTML element is used to specify a header for a document or section?", options: ["<top>", "<head>", "<header>", "<section>"], correct: 2, category: "HTML", difficulty: "Medium" },
  { q: "Which HTML element is used to define important text?", options: ["<important>", "<strong>", "<i>", "<b>"], correct: 1, category: "HTML", difficulty: "Easy" },
  { q: "Which HTML element is used to define emphasized text?", options: ["<i>", "<em>", "<italic>", "<strong>"], correct: 1, category: "HTML", difficulty: "Easy" },

  // CSS (20 Questions)
  { q: "What does CSS stand for?", options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "Which HTML attribute is used to define inline styles?", options: ["class", "styles", "font", "style"], correct: 3, category: "CSS", difficulty: "Easy" },
  { q: "Which is the correct CSS syntax?", options: ["body {color: black;}", "{body;color:black;}", "body:color=black;", "body:color:black;"], correct: 0, category: "CSS", difficulty: "Easy" },
  { q: "How do you insert a comment in a CSS file?", options: ["// this is a comment", "/* this is a comment */", "' this is a comment", "// this is a comment //"], correct: 1, category: "CSS", difficulty: "Easy" },
  { q: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg-color"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "How do you add a background color for all <h1> elements?", options: ["h1.all {background-color:#FFFFFF;}", "all.h1 {background-color:#FFFFFF;}", "h1 {background-color:#FFFFFF;}", "h1 {bg-color:#FFFFFF;}"], correct: 2, category: "CSS", difficulty: "Medium" },
  { q: "Which CSS property is used to change the text color of an element?", options: ["fgcolor", "text-color", "color", "font-color"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "What is the correct CSS syntax for making all the <p> elements bold?", options: ["p {font-weight:bold;}", "p {text-size:bold;}", "<p style='font-size:bold;'>", "p {font:bold;}"], correct: 0, category: "CSS", difficulty: "Medium" },
  { q: "How do you display hyperlinks without an underline?", options: ["a {text-decoration:none;}", "a {underline:none;}", "a {decoration:no-underline;}", "a {text-style:no-underline;}"], correct: 0, category: "CSS", difficulty: "Medium" },
  { q: "How do you make each word in a text start with a capital letter?", options: ["text-transform:capitalize", "text-style:capitalize", "transform:capitalize", "You can't do that with CSS"], correct: 0, category: "CSS", difficulty: "Hard" },
  { q: "Which property is used to change the font of an element?", options: ["font-style", "font-weight", "font-family", "font-type"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "How do you make the text bold?", options: ["font:bold;", "font-weight:bold;", "style:bold;", "font-style:bold;"], correct: 1, category: "CSS", difficulty: "Easy" },
  { q: "How do you display a border like this: The top border = 10px, bottom border = 5px, left border = 20px, right border = 1px?", options: ["border-width:10px 1px 5px 20px;", "border-width:10px 20px 5px 1px;", "border-width:5px 20px 10px 1px;", "border-width:10px 5px 20px 1px;"], correct: 0, category: "CSS", difficulty: "Hard" },
  { q: "Which property is used to change the left margin of an element?", options: ["padding-left", "margin-left", "indent", "margin-right"], correct: 1, category: "CSS", difficulty: "Medium" },
  { q: "When using the padding property; are you allowed to use negative values?", options: ["Yes", "No", "Only for top padding", "Only for bottom padding"], correct: 1, category: "CSS", difficulty: "Medium" },
  { q: "How do you make a list that lists its items with squares?", options: ["list-type: square;", "list-style-type: square;", "type: square;", "list: square;"], correct: 1, category: "CSS", difficulty: "Medium" },
  { q: "How do you select an element with id 'demo'?", options: ["demo", ".demo", "#demo", "*demo"], correct: 2, category: "CSS", difficulty: "Easy" },
  { q: "How do you select elements with class name 'test'?", options: ["test", ".test", "#test", "*test"], correct: 1, category: "CSS", difficulty: "Easy" },
  { q: "How do you select all p elements inside a div element?", options: ["div p", "div.p", "div + p", "div > p"], correct: 0, category: "CSS", difficulty: "Medium" },

  // JavaScript (20 Questions)
  { q: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "What is the correct JavaScript syntax to change the content of the HTML element below? <p id='demo'>This is a demonstration.</p>", options: ["document.getElementByName('p').innerHTML = 'Hello World!';", "document.getElementById('demo').innerHTML = 'Hello World!';", "#demo.innerHTML = 'Hello World!';", "document.getElement('p').innerHTML = 'Hello World!';"], correct: 1, category: "JavaScript", difficulty: "Medium" },
  { q: "Where is the correct place to insert a JavaScript?", options: ["The <head> section", "The <body> section", "Both the <head> and <body> section are correct", "The <footer> section"], correct: 2, category: "JavaScript", difficulty: "Medium" },
  { q: "What is the correct syntax for referring to an external script called 'xxx.js'?", options: ["<script name='xxx.js'>", "<script href='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "How do you write 'Hello World' in an alert box?", options: ["msgBox('Hello World');", "alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');"], correct: 3, category: "JavaScript", difficulty: "Easy" },
  { q: "How do you create a function in JavaScript?", options: ["function:myFunction()", "function myFunction()", "function = myFunction()", "myFunction():function"], correct: 1, category: "JavaScript", difficulty: "Easy" },
  { q: "How do you call a function named 'myFunction'?", options: ["call myFunction()", "myFunction()", "call function myFunction()", "execute myFunction()"], correct: 1, category: "JavaScript", difficulty: "Easy" },
  { q: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if i == 5 then", "if (i == 5)", "if i = 5"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "How to write an IF statement for executing some code if 'i' is NOT equal to 5?", options: ["if (i <> 5)", "if i =! 5 then", "if (i != 5)", "if i <> 5 then"], correct: 2, category: "JavaScript", difficulty: "Medium" },
  { q: "How does a WHILE loop start?", options: ["while (i <= 10; i++)", "while i = 1 to 10", "while (i <= 10)", "while i <= 10"], correct: 2, category: "JavaScript", difficulty: "Medium" },
  { q: "How does a FOR loop start?", options: ["for (i = 0; i <= 5; i++)", "for (i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5)"], correct: 0, category: "JavaScript", difficulty: "Medium" },
  { q: "How can you add a comment in a JavaScript?", options: ["'This is a comment", "", "//This is a comment", "*This is a comment*"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "How to insert a comment that has more than one line?", options: ["/*This comment has more than one line*/", "//This comment has more than one line//", "", "'This comment has more than one line"], correct: 0, category: "JavaScript", difficulty: "Medium" },
  { q: "What is the correct way to write a JavaScript array?", options: ["var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 'red', 'green', 'blue'", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"], correct: 1, category: "JavaScript", difficulty: "Easy" },
  { q: "How do you round the number 7.25, to the nearest integer?", options: ["round(7.25)", "Math.rnd(7.25)", "Math.round(7.25)", "rnd(7.25)"], correct: 2, category: "JavaScript", difficulty: "Medium" },
  { q: "How do you find the number with the highest value of x and y?", options: ["Math.max(x, y)", "ceil(x, y)", "Math.ceil(x, y)", "top(x, y)"], correct: 0, category: "JavaScript", difficulty: "Medium" },
  { q: "Which event occurs when the user clicks on an HTML element?", options: ["onmouseclick", "onchange", "onclick", "onmouseover"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "How do you declare a JavaScript variable?", options: ["v carName;", "var carName;", "variable carName;", "carName = var;"], correct: 1, category: "JavaScript", difficulty: "Easy" },
  { q: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], correct: 2, category: "JavaScript", difficulty: "Easy" },
  { q: "What will the following code return: Boolean(10 > 9)", options: ["false", "true", "NaN", "undefined"], correct: 1, category: "JavaScript", difficulty: "Medium" },

  // DBMS (20 Questions)
  { q: "What does DBMS stand for?", options: ["Data Base Management System", "Data Business Management System", "Database Main System", "Data Backup Management System"], correct: 0, category: "DBMS", difficulty: "Easy" },
  { q: "Which of the following is a type of DBMS?", options: ["Hierarchical", "Network", "Relational", "All of the above"], correct: 3, category: "DBMS", difficulty: "Medium" },
  { q: "What is a primary key?", options: ["A key that can be null", "A unique identifier for a record", "A key used for encryption", "A key that links two tables"], correct: 1, category: "DBMS", difficulty: "Easy" },
  { q: "What is a foreign key?", options: ["A key used in another country", "A unique identifier for a record", "A field that refers to the primary key in another table", "A key that cannot be null"], correct: 2, category: "DBMS", difficulty: "Medium" },
  { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "Sequential Query Language"], correct: 0, category: "DBMS", difficulty: "Easy" },
  { q: "Which SQL statement is used to extract data from a database?", options: ["GET", "OPEN", "SELECT", "EXTRACT"], correct: 2, category: "DBMS", difficulty: "Easy" },
  { q: "Which SQL statement is used to update data in a database?", options: ["SAVE", "UPDATE", "MODIFY", "CHANGE"], correct: 1, category: "DBMS", difficulty: "Easy" },
  { q: "Which SQL statement is used to delete data from a database?", options: ["REMOVE", "DELETE", "COLLAPSE", "DROP"], correct: 1, category: "DBMS", difficulty: "Easy" },
  { q: "Which SQL statement is used to insert new data in a database?", options: ["ADD NEW", "INSERT INTO", "ADD RECORD", "INSERT NEW"], correct: 1, category: "DBMS", difficulty: "Easy" },
  { q: "With SQL, how do you select all the columns from a table named 'Persons'?", options: ["SELECT [all] FROM Persons", "SELECT Persons", "SELECT * FROM Persons", "SELECT *.Persons"], correct: 2, category: "DBMS", difficulty: "Easy" },
  { q: "What is ACID property in DBMS?", options: ["Atomicity, Consistency, Isolation, Durability", "Atomicity, Combined, Isolation, Durability", "Automatic, Consistency, Isolation, Durability", "Atomicity, Consistency, Integrated, Durability"], correct: 0, category: "DBMS", difficulty: "Medium" },
  { q: "What is normalization?", options: ["Process of organizing data to reduce redundancy", "Process of making data normal", "Process of deleting data", "Process of backing up data"], correct: 0, category: "DBMS", difficulty: "Hard" },
  { q: "Which level of abstraction describes how data is actually stored?", options: ["Physical level", "Logical level", "View level", "External level"], correct: 0, category: "DBMS", difficulty: "Hard" },
  { q: "What is a 'join' in SQL?", options: ["Combining rows from two or more tables", "Deleting two tables", "Creating a new table", "Updating a table"], correct: 0, category: "DBMS", difficulty: "Medium" },
  { q: "Which command is used to remove a table from the database?", options: ["DELETE TABLE", "REMOVE TABLE", "DROP TABLE", "TRUNCATE TABLE"], correct: 2, category: "DBMS", difficulty: "Medium" },
  { q: "What is a 'view' in DBMS?", options: ["A physical table", "A virtual table based on a result-set", "A way to see the database", "A backup of a table"], correct: 1, category: "DBMS", difficulty: "Medium" },
  { q: "What is a 'transaction'?", options: ["A single unit of work", "A payment made to the database", "A log file", "A backup process"], correct: 0, category: "DBMS", difficulty: "Medium" },
  { q: "What is 'deadlock'?", options: ["A state where two or more tasks are waiting for each other", "A way to lock the database", "A security feature", "A type of database"], correct: 0, category: "DBMS", difficulty: "Hard" },
  { q: "Which normal form deals with transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], correct: 2, category: "DBMS", difficulty: "Hard" },
  { q: "What is an 'index' used for?", options: ["To speed up data retrieval", "To store more data", "To encrypt data", "To delete data"], correct: 0, category: "DBMS", difficulty: "Medium" },

	// Operating System (20 Questions)
	{ q: "What is an Operating System?", options: ["A hardware component", "A collection of software that manages hardware", "A type of database", "A web browser"], correct: 1, category: "OS", difficulty: "Easy" },
	{ q: "Which of the following is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], correct: 2, category: "OS" },
	{ q: "What is the main function of the kernel?", options: ["To provide a user interface", "To manage system resources", "To browse the internet", "To edit text files"], correct: 1, category: "OS", difficulty: "Easy" },
	{ q: "What is 'paging' in OS?", options: ["A memory management scheme", "A way to print documents", "A type of file system", "A process scheduling algorithm"], correct: 0, category: "OS", difficulty: "Easy" },
	{ q: "What is a 'process'?", options: ["A program in execution", "A hardware device", "A type of memory", "A user account"], correct: 0, category: "OS", difficulty: "Easy" },
	{ q: "What is 'virtual memory'?", options: ["Memory that doesn't exist", "A technique that allows execution of processes larger than physical memory", "Memory used by virtual reality", "A type of RAM"], correct: 1, category: "OS", difficulty: "Easy" },
	{ q: "What is 'thrashing'?", options: ["A process of cleaning the disk", "A state of excessive paging", "A type of virus", "A fast way of processing"], correct: 1, category: "OS", difficulty: "Medium" },
	{ q: "Which scheduling algorithm is non-preemptive?", options: ["Round Robin", "Shortest Job First (SJF)", "Priority Scheduling", "First-Come, First-Served (FCFS)"], correct: 3, category: "OS", difficulty: "Medium" },
	{ q: "What is a 'semaphore'?", options: ["A hardware device", "A variable used for process synchronization", "A type of memory", "A network protocol"], correct: 1, category: "OS", difficulty: "Medium" },
	{ q: "What is 'deadlock' in OS?", options: ["A system crash", "A situation where processes are stuck waiting for resources", "A way to lock the computer", "A security feature"], correct: 1, category: "OS" },
	{ q: "What is 'multitasking'?", options: ["Running multiple programs simultaneously", "Having multiple users", "Using multiple monitors", "Installing multiple OS"], correct: 0, category: "OS", difficulty: "Medium" },
	{ q: "What is a 'thread'?", options: ["A small process", "A lightweight unit of CPU utilization", "A type of cable", "A security protocol"], correct: 1, category: "OS", difficulty: "Medium" },
	{ q: "What is 'GUI'?", options: ["General User Interface", "Graphical User Interface", "Global User Interface", "Group User Interface"], correct: 1, category: "OS", difficulty: "Medium" },
	{ q: "Which of the following is a real-time operating system?", options: ["Windows 10", "Ubuntu", "RTLinux", "Android"], correct: 2, category: "OS", difficulty: "Medium" },
	{ q: "What is 'spooling'?", options: ["A way to speed up CPU", "Simultaneous Peripheral Operations On-Line", "A type of memory", "A process of deleting files"], correct: 1, category: "OS", difficulty: "Medium" },
	{ q: "What is 'fragmentation'?", options: ["Breaking a file into pieces", "Unused memory space", "A type of disk error", "A way to compress data"], correct: 1, category: "OS", difficulty: "Hard" },
	{ q: "What is 'booting'?", options: ["Restarting the computer", "Starting up the operating system", "Deleting files", "Installing software"], correct: 1, category: "OS", difficulty: "Hard" },
	{ q: "What is a 'file system'?", options: ["A way to organize files on a disk", "A collection of files", "A type of software", "A hardware device"], correct: 0, category: "OS", difficulty: "Hard" },
	{ q: "What is 'cache memory'?", options: ["Memory used for backups", "High-speed memory used by CPU", "Memory that is hidden", "A type of hard drive"], correct: 1, category: "OS", difficulty: "Hard" },
	{ q: "What is 'BIOS'?", options: ["Basic Input Output System", "Binary Input Output System", "Basic Internal Operating System", "Binary Internal Operating System"], correct: 0, category: "OS", difficulty: "Hard" },

	{
		q: "What is the time complexity of searching for an element in a balanced Binary Search Tree (BST)?",
		options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
		correct: 2,
		category: "DSA",
		difficulty: "Medium",
		explanation: "In a balanced BST, every comparison allows operations to skip about half of the remaining tree, resulting in a logarithmic time complexity: O(log n)."
	},
	{
		q: "Analyze the following Java code snippet:\n\nint[] arr = {1, 2, 3, 4, 5};\nSystem.out.println(arr[5]);\n\nWhat will be the output?",
		options: ["5", "0", "Compilation Error", "ArrayIndexOutOfBoundsException"],
		correct: 3,
		category: "DSA",
		difficulty: "Easy",
		explanation: "Arrays in Java are zero-indexed. An array of size 5 has valid indices from 0 to 4. Accessing index 5 throws an ArrayIndexOutOfBoundsException at runtime."
	},
	{
		q: "Which data structure is best suited for implementing a Breadth-First Search (BFS) algorithm in C++?",
		options: ["std::stack", "std::queue", "std::vector", "std::set"],
		correct: 1,
		category: "DSA",
		difficulty: "Medium",
		explanation: "BFS explores nodes level by level. A Queue (FIFO) ensures that nodes discovered first are processed first, which is the core requirement of BFS."
	},
	{
		q: "In C++, what is the difference between passing by value and passing by reference (using &)?",
		options: ["No difference", "Pass by value copies the data; pass by reference passes the memory address.", "Pass by reference is slower.", "Pass by value modifies the original variable."],
		correct: 1,
		category: "DSA",
		difficulty: "Medium",
		explanation: "Passing by value creates a local copy, so changes don't affect the original. Passing by reference (e.g., void func(int& x)) allows the function to modify the original variable directly without the overhead of copying."
	},
	// Add these to the "DSA" category in quiz.js
	{
		q: "What is the result of '5' + 2 in Java?",
		options: ["7", "52", "Compilation Error", "Runtime Exception"],
		correct: 1,
		category: "DSA",
		difficulty: "Easy",
		explanation: "In Java, using the '+' operator with a String results in string concatenation."
	},
	{
		q: "Which C++ STL container is implemented as a doubly linked list?",
		options: ["std::vector", "std::deque", "std::list", "std::forward_list"],
		correct: 2,
		category: "DSA",
		difficulty: "Medium"
	},
	{
		q: "In C++, which keyword is used to deallocate memory that was allocated with 'new'?",
		options: ["free", "remove", "delete", "destruct"],
		correct: 2,
		category: "DSA",
		difficulty: "Easy"
	},
	{
		q: "What is the worst-case time complexity of QuickSort?",
		options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
		correct: 1,
		category: "DSA",
		difficulty: "Hard",
		explanation: "Worst case occurs when the pivot is always the smallest or largest element (e.g., sorted array)."
	},
	{
		q: "In Java, which collection class allows null elements and maintains insertion order?",
		options: ["HashSet", "ArrayList", "TreeMap", "PriorityQueue"],
		correct: 1,
		category: "DSA",
		difficulty: "Medium"
	},
	{
		q: "What is the space complexity of a recursive Depth First Search (DFS) on a graph with V vertices and E edges?",
		options: ["O(V)", "O(E)", "O(V + E)", "O(1)"],
		correct: 0,
		category: "DSA",
		difficulty: "Hard",
		explanation: "The recursion stack can go as deep as the number of vertices in the worst case (a path graph)."
	},

	{
		q: "In C++, what happens if you don't provide a destructor in a class that uses dynamic memory?",
		options: ["The compiler creates one that deletes all pointers", "Memory leak occurs when an object goes out of scope", "The program won't compile", "The OS automatically cleans it up immediately"],
		correct: 1,
		category: "DSA",
		difficulty: "Hard"
	},
	{
		q: "Which Java interface should be implemented to allow an object to be sorted using Collections.sort()?",
		options: ["Serializable", "Cloneable", "Comparable", "Comparator"],
		correct: 2,
		category: "DSA",
		difficulty: "Medium"
	},
	{
		q: "What is the time complexity of building a heap from an array of n elements?",
		options: ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"],
		correct: 1,
		category: "DSA",
		difficulty: "Hard",
		explanation: "While it looks like n log n, the mathematical tight bound for building a heap (Heapify) is actually linear O(n)."
	},
	{
		q: "In C++ STL, which of these provides O(1) time complexity for both insertion and deletion at both ends?",
		options: ["std::vector", "std::list", "std::deque", "std::stack"],
		correct: 2,
		category: "DSA",
		difficulty: "Medium"
	},
	{
		q: "What is the 'Diamond Problem' in C++ and how is it solved?",
		options: ["Memory fragmentation / solved by smart pointers", "Multiple inheritance ambiguity / solved by virtual inheritance", "Recursive loops / solved by base cases", "Syntax error in templates / solved by typenames"],
		correct: 1,
		category: "DSA",
		difficulty: "Hard"
	}

];

let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timer;
let timeLeft = 15;
let subjectPerformance = {};

function handleNext() {
	clearInterval(timer);
	const currentQ = currentQuizQuestions[currentQuestionIndex];

	if (selectedOption === currentQ.correct) {
		score++;
	} else {
		subjectPerformance[currentQ.category] = (subjectPerformance[currentQ.category] || 0) + 1;
	}

	currentQuestionIndex++;
	if (currentQuestionIndex < currentQuizQuestions.length) {
		showQuestion();
	} else {
		showResult();
	}
}

document.getElementById('start-btn').onclick = function () {
	const selectedSubject = document.getElementById('subject-select').value;
	const selectedDifficulty = document.getElementById('difficulty-select').value;

	let filtered = questions.filter(q => {
		const subjectMatch = (selectedSubject === "All" || q.category === selectedSubject);
		const difficultyMatch = (selectedDifficulty === "All" || q.difficulty === selectedDifficulty);
		return subjectMatch && difficultyMatch;
	});

	if (filtered.length === 0) {
		alert("No questions found for this combination. Try a different difficulty.");
		return;
	}

	currentQuizQuestions = filtered.sort(() => 0.5 - Math.random()).slice(0, 10);

	document.getElementById('setup-box').style.display = 'none';
	document.getElementById('quiz-box').style.display = 'block';

	currentQuestionIndex = 0;
	score = 0;
	showQuestion();
};

function startTimer() {
	timeLeft = 15;
	const timerEl = document.getElementById('timer');
	timerEl.innerHTML = `<i class="far fa-clock"></i> Time: ${timeLeft}s`;

	clearInterval(timer);
	timer = setInterval(() => {
		timeLeft--;
		timerEl.innerHTML = `<i class="far fa-clock"></i> Time: ${timeLeft}s`;
		if (timeLeft <= 0) {
			clearInterval(timer);
			handleNext();
		}
	}, 1000);
}

function showQuestion() {
	const question = currentQuizQuestions[currentQuestionIndex];
	document.getElementById('progress').innerText = `Question ${currentQuestionIndex + 1} / ${currentQuizQuestions.length}`;
	document.getElementById('question-text').innerText = question.q;

	const container = document.getElementById('options-container');
	container.innerHTML = '';

	question.options.forEach((option, index) => {
		const div = document.createElement('div');
		div.className = 'option';
		div.innerHTML = `<span>${String.fromCharCode(65 + index)}</span> ${option}`;
		div.onclick = () => selectOption(index, div);
		container.appendChild(div);
	});

	document.getElementById('next-btn').style.display = 'none';
	selectedOption = null;
	startTimer();
}

function selectOption(index, element) {
	selectedOption = index;
	document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
	element.classList.add('selected');
	document.getElementById('next-btn').style.display = 'flex';
}

function handleNext() {
	clearInterval(timer);
	if (selectedOption === currentQuizQuestions[currentQuestionIndex].correct) {
		score++;
	}

	currentQuestionIndex++;
	if (currentQuestionIndex < currentQuizQuestions.length) {
		showQuestion();
	} else {
		showResult();
	}
}

document.getElementById('next-btn').onclick = handleNext;

function showResult() {
	document.getElementById('quiz-box').style.display = 'none';
	document.getElementById('result-box').style.display = 'block';
	document.getElementById('final-score').innerText = score;

	const subjectSelect = document.getElementById('subject-select');
	const subjectName = subjectSelect ? subjectSelect.value : "General";

	const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
	history.push({
		score: score,
		total: currentQuizQuestions.length,
		category: subjectName,
		date: new Date().toLocaleString()
	});
	localStorage.setItem('quizHistory', JSON.stringify(history));
}
