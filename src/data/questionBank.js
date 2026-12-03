/**
 * Skillify CS Question Bank & Mode Metadata
 * 5 Core CSE Modules (Frontend, DBMS, Java, C Programming, Operating Systems)
 * + 4 Interactive Datasets (Find the Bug, Drag & Drop, Syntax Fill-in, Speed T/F)
 */

export const MODE_META = {
  standard: {
    key: 'standard',
    chip: '🎯 Standard Quiz',
    heading: 'Choose a subject to launch your test',
    desc: 'Timed multiple-choice quizzes across core Computer Science topics.',
    action: 'Start Quiz →',
    timeLabel: '20s',
    timerSeconds: 20
  },
  ai_duel: {
    key: 'ai_duel',
    chip: '⚔️ 1v1 vs AI Bot',
    heading: '⚔️ 1v1 Battle vs CyberBot AI',
    desc: 'Direct 1v1 battle against Promise-simulated CyberBot AI across all 5 CSE subjects!',
    action: '⚔️ Battle AI →',
    timeLabel: '20s',
    timerSeconds: 20
  },
  ghost_duel: {
    key: 'ghost_duel',
    chip: '🔗 1v1 Ghost Link',
    heading: '🔗 1v1 Seeded Ghost Challenge',
    desc: 'Generate an instant Challenge Link/QR code or paste a friend’s SKL-... code to race on identical shuffled questions!',
    action: '🔗 Start Seeded Duel →',
    timeLabel: '20s',
    timerSeconds: 20
  },
  speed_tf: {
    key: 'speed_tf',
    chip: '⚡ True / False Speed',
    heading: '⚡ True / False Speed Round',
    desc: '5 seconds per question! High-speed tactile recall with keyboard hotkeys (T / F / Arrows).',
    action: '⚡ 5s Speed Round →',
    timeLabel: '5s',
    timerSeconds: 5
  },
  find_bug: {
    key: 'find_bug',
    chip: '🐛 Find the Bug',
    heading: '🐛 Find the Bug (Line-Click Debugging)',
    desc: 'Inspect real code snippets across all 5 subjects and click the buggy line!',
    action: '🐛 Debug Subject →',
    timeLabel: '20s',
    timerSeconds: 20
  },
  drag_drop: {
    key: 'drag_drop',
    chip: '🧩 Drag & Drop',
    heading: '🧩 Drag & Drop Sequencing',
    desc: 'Reorder code clauses, execution steps, and lifecycle states into valid sequence!',
    action: '🧩 Sequence Subject →',
    timeLabel: '30s',
    timerSeconds: 30
  },
  code_blank: {
    key: 'code_blank',
    chip: '⌨️ Syntax Fill-in',
    heading: '⌨️ Syntax Fill-in-the-Blank',
    desc: 'Type missing keywords and functions directly into the syntax prompt for any subject!',
    action: '⌨️ Syntax Fill →',
    timeLabel: '20s',
    timerSeconds: 20
  }
};

export const QUIZ_DATA = {
  frontend: {
    title: 'Frontend Engineering',
    shortTag: 'FRONTEND',
    desc: 'HTML5 semantics, CSS Flexbox/Grid, ES6+ JavaScript, DOM events.',
    color: 'var(--web)',
    questions: [
      {
        q: 'Which semantic HTML5 element represents self-contained, independent content like a blog post or news item?',
        options: ['<section>', '<article>', '<aside>', '<div>'],
        answer: 1,
        explanation: '<article> is specifically designed for self-contained, reusable content that can be distributed independently.'
      },
      {
        q: 'What flexbox CSS property controls the distribution of extra space along the main axis?',
        options: ['align-items', 'justify-content', 'flex-direction', 'align-content'],
        answer: 1,
        explanation: 'justify-content defines how space is distributed along the main axis of a flex container.'
      },
      {
        q: 'Which JavaScript keyword creates a block-scoped variable that cannot be reassigned?',
        options: ['var', 'let', 'const', 'static'],
        answer: 2,
        explanation: 'const declares block-scoped variables whose value binding cannot be re-assigned after initialization.'
      },
      {
        q: 'What does the Array.prototype.map() method return in JavaScript?',
        options: ['The modified original array', 'A new array with transformed elements', 'A single aggregated primitive value', 'A boolean flag indicating match'],
        answer: 1,
        explanation: 'map() creates a brand new array populated with the results of calling a provided function on every element.'
      },
      {
        q: "Which CSS box-sizing value ensures padding and border are included in the element's total width and height?",
        options: ['content-box', 'border-box', 'padding-box', 'inherit'],
        answer: 1,
        explanation: 'border-box forces width and height to include content, padding, and borders.'
      },
      {
        q: 'What event occurs when an input field loses focus in DOM scripting?',
        options: ['focus', 'change', 'blur', 'submit'],
        answer: 2,
        explanation: 'The blur event fires when an element loses focus.'
      },
      {
        q: 'How do you pass arguments to an ES6 Arrow function concise body?',
        options: ['(a, b) => a + b', 'function(a, b) { return a + b; }', '=> (a, b) -> a + b', 'arrow(a, b) => a + b'],
        answer: 0,
        explanation: '(a, b) => a + b is the exact ES6 arrow function syntax with implicit return.'
      },
      {
        q: 'What HTTP response header status code represents successful resource creation?',
        options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
        answer: 1,
        explanation: '201 Created indicates that the HTTP request succeeded and led to the creation of a resource.'
      },
      {
        q: 'Which method converts a JavaScript object into a JSON formatted string?',
        options: ['JSON.parse()', 'JSON.stringify()', 'Object.toJSON()', 'String.fromObject()'],
        answer: 1,
        explanation: 'JSON.stringify() serializes a JS object or primitive into a JSON string.'
      },
      {
        q: 'Which selector targets all direct child paragraph elements of a div container in CSS?',
        options: ['div p', 'div > p', 'div + p', 'div ~ p'],
        answer: 1,
        explanation: 'The child combinator (>) selects elements that are direct children of a specified parent.'
      }
    ]
  },
  dbms: {
    title: 'DBMS & SQL',
    shortTag: 'DBMS',
    desc: 'Database concepts, SQL queries, normalization, ACID properties, indexing.',
    color: 'var(--dbms)',
    questions: [
      {
        q: "What does the 'I' stand for in the database ACID transaction properties?",
        options: ['Integrity', 'Isolation', 'Indexability', 'Inheritance'],
        answer: 1,
        explanation: 'Isolation guarantees that concurrent transactions execute without interfering with each other.'
      },
      {
        q: 'Which SQL clause is used to filter records aggregated by a GROUP BY clause?',
        options: ['WHERE', 'HAVING', 'FILTER', 'ORDER BY'],
        answer: 1,
        explanation: 'HAVING filters groups created by GROUP BY, while WHERE filters individual rows prior to grouping.'
      },
      {
        q: 'A database table is in 2NF if it is in 1NF and has no:',
        options: ['Transitive functional dependencies', 'Partial functional dependencies', 'Multivalued dependencies', 'Duplicate key columns'],
        answer: 1,
        explanation: '2NF requires eliminating partial dependencies (non-prime attribute depending on part of a composite candidate key).'
      },
      {
        q: 'Which JOIN type returns all records from the left table and matched records from the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
        answer: 1,
        explanation: 'LEFT JOIN (or LEFT OUTER JOIN) returns all rows from the left table and matched values from the right.'
      },
      {
        q: 'What type of key uniquely identifies a record in another referenced table?',
        options: ['Primary Key', 'Foreign Key', 'Candidate Key', 'Super Key'],
        answer: 1,
        explanation: 'A Foreign Key is a field (or collection of fields) in one table that refers to the Primary Key in another table.'
      },
      {
        q: 'Which SQL command is classified as a DDL (Data Definition Language) statement?',
        options: ['SELECT', 'INSERT', 'CREATE', 'UPDATE'],
        answer: 2,
        explanation: 'CREATE defines database schema objects and is part of DDL commands (along with ALTER, DROP, TRUNCATE).'
      },
      {
        q: 'What functional dependency condition defines Boyce-Codd Normal Form (BCNF)?',
        options: ['For every X -> Y, X must be a super key', 'Every attribute must be atomic', 'No partial dependencies allowed', 'No transitive dependencies allowed'],
        answer: 0,
        explanation: 'BCNF is a stricter 3NF variant requiring that for every functional dependency X -> Y, X must be a super key.'
      },
      {
        q: 'Which database indexing structure keeps data sorted and allows search, insertion, and deletion in logarithmic time?',
        options: ['B+ Tree', 'Linked List', 'Hash Table', 'Binary Stack'],
        answer: 0,
        explanation: 'B+ Trees are balanced search trees widely utilized in DBMS indexing for sequential disk block access.'
      },
      {
        q: 'What is the result of a SQL query containing SELECT COUNT(*) FROM table when the table is completely empty?',
        options: ['NULL', '0', 'Undefined', 'SQL Error'],
        answer: 1,
        explanation: 'COUNT(*) returns 0 when there are no matching rows in the table.'
      },
      {
        q: 'Which transaction state occurs immediately after all SQL operations complete successfully before committing?',
        options: ['Active', 'Partially Committed', 'Committed', 'Terminated'],
        answer: 1,
        explanation: 'A transaction enters the Partially Committed state after its final statement has been executed.'
      }
    ]
  },
  java: {
    title: 'Java Programming',
    shortTag: 'JAVA',
    desc: 'Java OOPs principles, syntax, exception handling, collections framework.',
    color: 'var(--java)',
    questions: [
      {
        q: 'Which OOP concept allows a subclass to provide a specific implementation of a method declared in its superclass?',
        options: ['Method Overloading', 'Method Overriding', 'Encapsulation', 'Abstraction'],
        answer: 1,
        explanation: 'Method Overriding allows a subclass to provide a specific implementation for a superclass method.'
      },
      {
        q: 'Which Java collection interface guarantees unique elements and no duplicates?',
        options: ['List', 'Set', 'Queue', 'Map'],
        answer: 1,
        explanation: 'The Set interface models a mathematical set and contains no duplicate elements.'
      },
      {
        q: 'What keyword prevents a class from being inherited or a method from being overridden in Java?',
        options: ['static', 'final', 'abstract', 'super'],
        answer: 1,
        explanation: 'The final keyword prevents inheritance when applied to classes and overriding when applied to methods.'
      },
      {
        q: 'Where are Java Object instances allocated during runtime execution?',
        options: ['Call Stack', 'Heap Memory', 'Method Area', 'Register Set'],
        answer: 1,
        explanation: 'All objects in Java are dynamically allocated on the Heap Memory.'
      },
      {
        q: 'Which exception type in Java must be caught or declared in the method signature (Checked Exception)?',
        options: ['NullPointerException', 'ArithmeticException', 'IOException', 'ArrayIndexOutOfBoundsException'],
        answer: 2,
        explanation: 'IOException is a checked exception inheriting directly from Exception (and not RuntimeException).'
      },
      {
        q: 'What is the default value of an uninitialized instance variable of type boolean in Java?',
        options: ['true', 'false', 'null', '0'],
        answer: 1,
        explanation: 'Instance boolean variables default to false in Java.'
      },
      {
        q: 'Which interface must be implemented to sort custom objects using Collections.sort(list)?',
        options: ['Comparable', 'Cloneable', 'Serializable', 'Iterable'],
        answer: 0,
        explanation: 'Implementing Comparable<T> defines natural ordering via the compareTo() method.'
      },
      {
        q: 'What is the size of an int data type variable in Java?',
        options: ['16 bits (2 bytes)', '32 bits (4 bytes)', '64 bits (8 bytes)', 'Depends on JVM host OS'],
        answer: 1,
        explanation: 'Java primitives have fixed sizes platform-independently; an int is strictly 32 bits (4 bytes).'
      },
      {
        q: 'Which block in exception handling executes regardless of whether an exception is thrown or caught?',
        options: ['try', 'catch', 'finally', 'throw'],
        answer: 2,
        explanation: 'The finally block always executes when the try-catch block exits, ensuring cleanup.'
      },
      {
        q: 'What feature introduced in Java 8 allows passing functionality as method arguments?',
        options: ['Generics', 'Lambda Expressions', 'Annotations', 'Reflection API'],
        answer: 1,
        explanation: 'Lambda expressions enable functional programming patterns in Java 8+.'
      }
    ]
  },
  cprog: {
    title: 'C Programming',
    shortTag: 'C-PROG',
    desc: 'Pointers, dynamic memory allocation, structs, functions, preprocessor directives.',
    color: 'var(--c)',
    questions: [
      {
        q: 'Which operator is used to access the memory address of a variable in C?',
        options: ['*', '&', '->', '.'],
        answer: 1,
        explanation: 'The address-of operator (&) returns the memory address of a variable.'
      },
      {
        q: 'Which standard library function allocates memory dynamically and initializes all bytes to zero?',
        options: ['malloc()', 'calloc()', 'realloc()', 'free()'],
        answer: 1,
        explanation: 'calloc(n, size) allocates memory blocks and initializes every byte to zero (unlike malloc).'
      },
      {
        q: 'What is the value of an uninitialized local pointer variable in C?',
        options: ['NULL', '0', 'Wild / Garbage address', 'Valid heap memory'],
        answer: 2,
        explanation: 'Uninitialized local pointers contain unpredictable garbage memory addresses (wild pointers).'
      },
      {
        q: 'Which keyword defines custom structure types containing variables of different data types under one name?',
        options: ['enum', 'union', 'struct', 'typedef'],
        answer: 2,
        explanation: 'struct allows grouping variables of different types into a single user-defined record.'
      },
      {
        q: 'What operator accesses structure members when holding a pointer to a struct instance?',
        options: ['.', '->', '*', '&'],
        answer: 1,
        explanation: 'The arrow operator (->) dereferences a structure pointer to access its members.'
      },
      {
        q: 'Which C standard header file declares dynamic memory functions like malloc() and free()?',
        options: ['<stdio.h>', '<stdlib.h>', '<string.h>', '<memory.h>'],
        answer: 1,
        explanation: '<stdlib.h> contains function prototypes for memory management, conversion, and process control.'
      },
      {
        q: 'What happens if free(ptr) is called twice on the same allocated pointer without reallocation?',
        options: ['Memory is safely freed again', 'Double Free Vulnerability / Runtime Segmentation Fault', 'Pointer turns to NULL automatically', 'No effect'],
        answer: 1,
        explanation: 'Freeing already deallocated memory causes undefined behavior and potential double free crash.'
      },
      {
        q: 'Which string function calculates the length of a null-terminated string in C?',
        options: ['sizeof()', 'strlen()', 'strcat()', 'strcmp()'],
        answer: 1,
        explanation: "strlen() counts characters up to (excluding) the terminating null byte ('\\0')."
      },
      {
        q: 'What is the return type of main() in standard ANSI C?',
        options: ['void', 'int', 'char', 'float'],
        answer: 1,
        explanation: 'Standard C specifies main() returns int to communicate execution status to the operating system.'
      },
      {
        q: 'What preprocessor directive defines symbolic constants in C?',
        options: ['#include', '#define', '#pragma', '#ifdef'],
        answer: 1,
        explanation: '#define creates macro constants replaced by the preprocessor prior to compilation.'
      }
    ]
  },
  os: {
    title: 'Operating Systems',
    shortTag: 'OS',
    desc: 'Process management, CPU scheduling, threads, deadlocks, virtual memory.',
    color: 'var(--os)',
    questions: [
      {
        q: 'What state does a process enter when waiting for an I/O operation to complete?',
        options: ['Ready', 'Running', 'Blocked / Waiting', 'Terminated'],
        answer: 2,
        explanation: 'When a process requests I/O, it transitions from Running to Blocked/Waiting until the I/O completes.'
      },
      {
        q: 'Which CPU scheduling algorithm gives the lowest average waiting time for a set of processes?',
        options: ['First-Come, First-Served (FCFS)', 'Shortest Job First (SJF)', 'Round Robin (RR)', 'Priority Scheduling'],
        answer: 1,
        explanation: 'Shortest Job First (SJF) is mathematically optimal for minimizing average process waiting time.'
      },
      {
        q: "What condition is NOT one of Coffman's four required conditions for deadlock to occur?",
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
        answer: 2,
        explanation: 'No Preemption is a deadlock condition. Preemption allowed actually prevents or breaks deadlocks.'
      },
      {
        q: 'What is the lightweight unit of execution within a single process that shares code and data memory?',
        options: ['Thread', 'Daemon', 'Sub-process', 'PCB'],
        answer: 0,
        explanation: 'A Thread is an execution unit inside a process sharing code, data, and OS resources.'
      },
      {
        q: 'Which memory management technique divides physical memory into fixed-sized blocks?',
        options: ['Pages', 'Frames', 'Segments', 'Partitions'],
        answer: 1,
        explanation: 'Physical memory is divided into fixed-sized blocks called Frames; logical memory into Pages.'
      },
      {
        q: 'What occurs when the OS spends more time swapping pages in and out than executing instructions?',
        options: ['Fragmentation', 'Thrashing', 'Deadlock', 'Context Switching'],
        answer: 1,
        explanation: 'Thrashing occurs when high page fault rates cause continuous swapping, crippling performance.'
      },
      {
        q: 'Which algorithm is used for deadlock avoidance by evaluating resource allocation safety?',
        options: ["Banker's Algorithm", "Dijkstra's Algorithm", "Peterson's Algorithm", 'Round Robin'],
        answer: 0,
        explanation: "Banker's Algorithm checks resource request allocation safety to avoid deadlock states."
      },
      {
        q: 'What mechanism allows processes to communicate and synchronize actions without shared memory?',
        options: ['Inter-Process Communication (IPC)', 'Virtual Paging', 'Interrupt Vector', 'DMA Transfer'],
        answer: 0,
        explanation: 'IPC mechanisms (like message queues, sockets, pipes) facilitate process interaction.'
      },
      {
        q: 'What OS data structure stores state information, registers, and memory boundaries for a process?',
        options: ['Page Table', 'Process Control Block (PCB)', 'File Control Block', 'Segment Table'],
        answer: 1,
        explanation: 'The Process Control Block (PCB) contains all bookkeeping data for a process.'
      },
      {
        q: 'What scheduling algorithm uses a fixed time quantum in a cyclic order?',
        options: ['Round Robin (RR)', 'Priority Scheduling', 'FCFS', 'Multi-level Queue'],
        answer: 0,
        explanation: 'Round Robin assigns a fixed time slice (quantum) to each ready process in circular order.'
      }
    ]
  }
};

export const INTERACTIVE_DATA = {
  find_bug: {
    frontend: [
      {
        q: 'Spot the invalid CSS flexbox alignment property in this style block:',
        codeLines: [
          '.container {',
          '    display: flex;',
          '    justify-content: center;',
          '    align-items: middle; // Bug: invalid alignment value',
          '    flex-direction: column;',
          '}'
        ],
        bugLine: 3,
        explanation: 'Line 4 uses `middle` which is invalid for Flexbox `align-items`. The valid keyword is `center`.'
      },
      {
        q: 'Identify the line causing an illegal re-assignment error in ES6 JS:',
        codeLines: [
          'function calculateTotal(price) {',
          '    const tax = 0.18;',
          '    let total = price + (price * tax);',
          '    tax = 0.20; // Bug: re-assigning const variable',
          '    return total;',
          '}'
        ],
        bugLine: 3,
        explanation: 'Line 4 re-assigns `tax` which was declared as a `const` primitive binding.'
      },
      {
        q: 'Find the broken event listener arrow function syntax line:',
        codeLines: [
          "const btn = document.querySelector('#submitBtn');",
          "btn.addEventListener('click', (e) => {",
          '    e.preventDefault();',
          "    console.log('Submitted');",
          '  => { return false; } // Bug: invalid inline syntax',
          '});'
        ],
        bugLine: 4,
        explanation: 'Line 5 contains invalid standalone arrow function syntax inside the event handler.'
      }
    ],
    dbms: [
      {
        q: 'Locate the invalid SQL filtering clause in this grouped query:',
        codeLines: [
          'SELECT department_id, COUNT(*) AS emp_count',
          'FROM employees',
          'WHERE COUNT(*) > 5 // Bug: aggregate filter in WHERE',
          'GROUP BY department_id;'
        ],
        bugLine: 2,
        explanation: 'Line 3 uses `WHERE` with an aggregate function `COUNT(*)`. Aggregates must be filtered using `HAVING` after `GROUP BY`.'
      },
      {
        q: 'Spot the invalid JOIN syntax in this SQL statement:',
        codeLines: [
          'SELECT e.name, d.dept_name',
          'FROM employees e',
          'JOIN departments d WHERE e.dept_id = d.id; // Bug: WHERE instead of ON',
          'ORDER BY e.name;'
        ],
        bugLine: 2,
        explanation: 'Line 3 uses `JOIN ... WHERE` instead of standard ANSI JOIN syntax requiring `ON e.dept_id = d.id`.'
      }
    ],
    java: [
      {
        q: 'Locate the bug in this Java String comparison code:',
        codeLines: [
          'public class Test {',
          '    public static void main(String[] args) {',
          '        String s1 = new String("skillify");',
          '        String s2 = new String("skillify");',
          '        if (s1 == s2) { // Bug: Reference comparison instead of .equals()',
          '            System.out.println("Equal");',
          '        }',
          '    }',
          '}'
        ],
        bugLine: 4,
        explanation: 'Line 5 uses `==` which compares object reference addresses instead of string values (`.equals()`).'
      },
      {
        q: 'Find the line attempting to override a final superclass method:',
        codeLines: [
          'class Parent {',
          '    final void display() { System.out.println("Parent"); }',
          '}',
          'class Child extends Parent {',
          '    void display() { System.out.println("Child"); } // Bug: cannot override final method',
          '}'
        ],
        bugLine: 4,
        explanation: 'Line 5 attempts to override `display()` which is declared as `final` in the superclass.'
      }
    ],
    cprog: [
      {
        q: 'Identify the line with the syntax/logic bug in this C pointer function:',
        codeLines: [
          '#include <stdio.h>',
          'void updateVal(int *p) {',
          '    *p = 100;',
          '}',
          'int main() {',
          '    int *ptr;',
          '    updateVal(ptr); // Bug: Dereferencing uninitialized wild pointer!',
          '    return 0;',
          '}'
        ],
        bugLine: 6,
        explanation: 'Line 7 passes an uninitialized wild pointer `ptr` to `updateVal()`, causing memory corruption.'
      },
      {
        q: 'Find the double-free memory corruption bug line below:',
        codeLines: [
          'int *arr = (int*) malloc(10 * sizeof(int));',
          'free(arr);',
          'arr[0] = 5;',
          'free(arr); // Bug: Double free vulnerability',
          'return 0;'
        ],
        bugLine: 3,
        explanation: 'Line 4 calls `free(arr)` a second time on memory that was already deallocated.'
      }
    ],
    os: [
      {
        q: 'Identify the bug in this process loop causing priority starvation:',
        codeLines: [
          'while (has_processes) {',
          '    Process p = get_highest_priority();',
          '    execute(p);',
          '    p.priority++; // Bug: Uncapped priority boosting low processes never run!',
          '}'
        ],
        bugLine: 3,
        explanation: 'Line 4 continuously boosts executing process priority, permanently starving lower priority ready processes.'
      }
    ]
  },
  drag_drop: {
    frontend: [
      {
        q: 'Drag the HTML5 document layout tags into proper top-to-bottom skeleton order:',
        items: ['<main>Content</main>', '<!DOCTYPE html>', '<footer>Footer</footer>', '<html>', '<header>Header</header>'],
        correctOrder: ['<!DOCTYPE html>', '<html>', '<header>Header</header>', '<main>Content</main>', '<footer>Footer</footer>'],
        explanation: 'Standard semantic HTML skeleton structure flows from DOCTYPE -> html -> header -> main -> footer.'
      }
    ],
    dbms: [
      {
        q: 'Drag the SQL query clauses into the correct execution & logical syntax order:',
        items: ['WHERE age > 18', 'GROUP BY department', 'SELECT department, COUNT(*)', 'HAVING COUNT(*) > 5', 'FROM employees'],
        correctOrder: ['SELECT department, COUNT(*)', 'FROM employees', 'WHERE age > 18', 'GROUP BY department', 'HAVING COUNT(*) > 5'],
        explanation: 'Standard ANSI SQL syntax requires: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING.'
      }
    ],
    java: [
      {
        q: 'Order these Java exception handling blocks into valid compilation order:',
        items: ['finally { cleanup(); }', 'try { processData(); }', 'catch (IOException e) { log(e); }', 'catch (Exception e) { handle(e); }'],
        correctOrder: ['try { processData(); }', 'catch (IOException e) { log(e); }', 'catch (Exception e) { handle(e); }', 'finally { cleanup(); }'],
        explanation: 'Java requires try block first, specific subclass exceptions before general Exception, followed by finally block.'
      }
    ],
    cprog: [
      {
        q: 'Order these C compilation pipeline stages from source file to executable:',
        items: ['Linker (Generates .exe)', 'Preprocessor (Expands #include/#define)', 'Compiler (Generates Assembly .s)', 'Assembler (Generates Machine Object .o)'],
        correctOrder: ['Preprocessor (Expands #include/#define)', 'Compiler (Generates Assembly .s)', 'Assembler (Generates Machine Object .o)', 'Linker (Generates .exe)'],
        explanation: 'The C compilation sequence is Preprocessing -> Compilation -> Assembly -> Linking.'
      }
    ],
    os: [
      {
        q: 'Arrange the standard OS Process Lifecycle states from creation to completion:',
        items: ['Running State', 'Ready Queue', 'Terminated State', 'New State', 'Waiting / Blocked'],
        correctOrder: ['New State', 'Ready Queue', 'Running State', 'Waiting / Blocked', 'Terminated State'],
        explanation: 'Process state transitions: New -> Ready -> Running -> Waiting/Blocked -> Terminated.'
      }
    ]
  },
  code_blank: {
    frontend: [
      {
        q: 'Fill in the missing ES6 DOM method to attach a click listener:',
        snippet: "const btn = document.querySelector('#btn');\nbtn.________('click', handleClick);",
        targetAnswer: 'addEventListener',
        explanation: 'addEventListener registers an event handler function on the target element.'
      }
    ],
    dbms: [
      {
        q: 'Type the SQL constraint keyword to enforce unique non-null row identification:',
        snippet: 'CREATE TABLE Users (\n    id INT ________ KEY,\n    name VARCHAR(50)\n);',
        targetAnswer: 'PRIMARY',
        explanation: 'PRIMARY KEY uniquely identifies each record in a relational table.'
      }
    ],
    java: [
      {
        q: 'Complete the Java keyword used to invoke a superclass constructor:',
        snippet: 'public ChildClass() {\n    ________(); // Invoke parent constructor\n}',
        targetAnswer: 'super',
        explanation: 'super() calls the direct parent class constructor in Java.'
      }
    ],
    cprog: [
      {
        q: 'Fill in the missing C library function to allocate heap memory:',
        snippet: 'int *arr = (int*) ________(50 * sizeof(int));',
        targetAnswer: 'malloc',
        explanation: 'malloc(size) dynamically allocates uninitialized memory blocks on the heap.'
      }
    ],
    os: [
      {
        q: 'Type the POSIX system call used to create a new child process in UNIX/Linux:',
        snippet: 'pid_t pid = ________();\nif (pid == 0) { /* Child process */ }',
        targetAnswer: 'fork',
        explanation: 'fork() creates a new child process by duplicating the calling process.'
      }
    ]
  },
  speed_tf: {
    frontend: [
      {
        q: 'True or False: JavaScript Array.prototype.sort() sorts numbers numerically by default.',
        answer: false,
        explanation: "False! JS sort() converts elements to strings by default, sorting '10' before '2'."
      },
      {
        q: 'True or False: HTML5 localStorage data persists across browser tab closures.',
        answer: true,
        explanation: 'True! localStorage data has no expiration time.'
      }
    ],
    dbms: [
      {
        q: 'True or False: The HAVING clause can filter individual table rows before GROUP BY aggregation.',
        answer: false,
        explanation: 'False! WHERE filters rows before aggregation; HAVING filters groups after aggregation.'
      },
      {
        q: 'True or False: Foreign keys must reference a primary key or unique key in another table.',
        answer: true,
        explanation: 'True! Foreign keys establish referential integrity to primary/unique keys.'
      }
    ],
    java: [
      {
        q: 'True or False: Java garbage collection guarantees immediate memory deallocation upon calling System.gc().',
        answer: false,
        explanation: 'False! System.gc() is only a recommendation to the JVM; execution time is non-deterministic.'
      },
      {
        q: 'True or False: An interface in Java can contain private helper methods since Java 9.',
        answer: true,
        explanation: 'True! Java 9 introduced private methods in interfaces for code reuse inside default methods.'
      }
    ],
    cprog: [
      {
        q: 'True or False: In C, array names decay into pointers to their first element when passed to functions.',
        answer: true,
        explanation: 'True! Array names evaluate to the address of their first element (&arr[0]).'
      },
      {
        q: 'True or False: Freeing a NULL pointer in standard C causes an immediate runtime segmentation fault.',
        answer: false,
        explanation: 'False! Standard C specifies free(NULL) is a safe no-op.'
      }
    ],
    os: [
      {
        q: "True or False: Deadlock can be prevented by eliminating any one of Coffman's 4 conditions.",
        answer: true,
        explanation: 'True! Breaking at least one condition (e.g. Hold & Wait) guarantees deadlock prevention.'
      },
      {
        q: 'True or False: Threads belonging to the same process share their call stacks and register sets.',
        answer: false,
        explanation: 'False! Each thread has its own private stack and register set, though heap memory is shared.'
      }
    ]
  }
};
