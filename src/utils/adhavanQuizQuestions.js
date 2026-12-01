// Adhavan's original quiz bank: 54 questions across 9 topics.
// Generated from src/data/quiz-questions.ts in the earlier build.

export const csharpQuestions = [
  {
    "id": 1,
    "topic": "C#",
    "question": "Which C# keyword declares a value type?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "class",
        "code": false
      },
      {
        "text": "struct",
        "code": false
      },
      {
        "text": "interface",
        "code": false
      },
      {
        "text": "delegate",
        "code": false
      }
    ],
    "answer": "struct",
    "explanation": {
      "text": "A struct is a value type. Classes, interfaces and delegates are reference types (a delegate is a reference to a method object).",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "C#",
    "question": "What does the `var` keyword do in C#?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Declares a dynamically typed variable",
        "code": false
      },
      {
        "text": "Lets the compiler infer the type at compile time",
        "code": false
      },
      {
        "text": "Creates a variable with no type",
        "code": false
      },
      {
        "text": "Makes the variable nullable",
        "code": false
      }
    ],
    "answer": "Lets the compiler infer the type at compile time",
    "explanation": {
      "text": "var is implicitly typed but still statically checked. The compiler infers the type from the initializer at compile time.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "C#",
    "question": "What is the main benefit of `async`/`await` in an I/O-bound operation?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It makes the CPU execute the operation faster",
        "code": false
      },
      {
        "text": "It releases the current thread while the operation is in progress",
        "code": false
      },
      {
        "text": "It automatically parallelises every loop",
        "code": false
      },
      {
        "text": "It moves work onto a background thread pool thread",
        "code": false
      }
    ],
    "answer": "It releases the current thread while the operation is in progress",
    "explanation": {
      "text": "await frees the thread to do other work while the I/O is outstanding. It is about scalability, not making a single operation intrinsically faster.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "C#",
    "question": "When does a LINQ query over `IEnumerable<T>` normally execute?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "When the query variable is declared",
        "code": false
      },
      {
        "text": "When the method containing it is compiled",
        "code": false
      },
      {
        "text": "When the sequence is enumerated",
        "code": false
      },
      {
        "text": "Only when ToList is called, and never otherwise",
        "code": false
      }
    ],
    "answer": "When the sequence is enumerated",
    "explanation": {
      "text": "LINQ over IEnumerable uses deferred execution: the query runs when it is enumerated. ToList or ToArray force that enumeration immediately.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "C#",
    "question": "Which statement about `Span<T>` is correct?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It is a class that can be stored on the heap",
        "code": false
      },
      {
        "text": "It is a ref struct that provides a view over contiguous memory",
        "code": false
      },
      {
        "text": "It allocates a new array for every slice",
        "code": false
      },
      {
        "text": "It can be used across an await boundary",
        "code": false
      }
    ],
    "answer": "It is a ref struct that provides a view over contiguous memory",
    "explanation": {
      "text": "Span<T> is a ref struct providing a type-safe view over contiguous memory. It is stack-only and cannot cross await or be boxed.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "C#",
    "question": "How does a C# record compare equality by default?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "By object reference only",
        "code": false
      },
      {
        "text": "By reference, then by hash code",
        "code": false
      },
      {
        "text": "By value across its fields and properties",
        "code": false
      },
      {
        "text": "Only by its primary constructor parameters' names",
        "code": false
      }
    ],
    "answer": "By value across its fields and properties",
    "explanation": {
      "text": "Records use value equality: two records of the same type are equal when their fields/properties are equal. Reference types inside still use their own equality semantics.",
      "code": false
    }
  }
];

export const dotnetQuestions = [
  {
    "id": 1,
    "topic": ".NET",
    "question": "Which runtime executes .NET applications?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "JVM",
        "code": false
      },
      {
        "text": "CLR",
        "code": false
      },
      {
        "text": "V8",
        "code": false
      },
      {
        "text": "CPython",
        "code": false
      }
    ],
    "answer": "CLR",
    "explanation": {
      "text": "The Common Language Runtime (CLR) executes .NET assemblies, handles memory management and provides the runtime services.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": ".NET",
    "question": "Which command restores dependencies, builds and runs a .NET project?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "dotnet serve",
        "code": false
      },
      {
        "text": "dotnet run",
        "code": false
      },
      {
        "text": "dotnet publish",
        "code": false
      },
      {
        "text": "dotnet restore --run",
        "code": false
      }
    ],
    "answer": "dotnet run",
    "explanation": {
      "text": "dotnet run builds and runs the project. It restores dependencies first when needed.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": ".NET",
    "question": "In ASP.NET Core, what is the default lifetime of a service registered with Scoped?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "One instance per application",
        "code": false
      },
      {
        "text": "One instance per HTTP request",
        "code": false
      },
      {
        "text": "A new instance every time it is resolved, including within one request",
        "code": false
      },
      {
        "text": "One instance per thread",
        "code": false
      }
    ],
    "answer": "One instance per HTTP request",
    "explanation": {
      "text": "Scoped services are created once per request scope. They are shared by all resolutions within that request and disposed at the end.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": ".NET",
    "question": "What is the purpose of the `using` statement for an `IDisposable`?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It imports a namespace",
        "code": false
      },
      {
        "text": "It ensures Dispose is called deterministically when scope exits",
        "code": false
      },
      {
        "text": "It forces immediate garbage collection",
        "code": false
      },
      {
        "text": "It makes the object thread-safe",
        "code": false
      }
    ],
    "answer": "It ensures Dispose is called deterministically when scope exits",
    "explanation": {
      "text": "using calls Dispose when control leaves the block, even if an exception is thrown. It is deterministic cleanup, not garbage collection.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": ".NET",
    "question": "What is the Large Object Heap (LOH) in .NET?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A heap reserved for strings only",
        "code": false
      },
      {
        "text": "A heap area for objects of roughly 85 KB or larger",
        "code": false
      },
      {
        "text": "A pool used only by ASP.NET Core",
        "code": false
      },
      {
        "text": "The memory used by the compiler",
        "code": false
      }
    ],
    "answer": "A heap area for objects of roughly 85 KB or larger",
    "explanation": {
      "text": "The LOH holds large objects (commonly >= 85,000 bytes). They are collected with generation 2 and can cause fragmentation if allocated repeatedly.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": ".NET",
    "question": "Which garbage collector mode is tuned for throughput on a multiprocessor server?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Workstation GC",
        "code": false
      },
      {
        "text": "Server GC",
        "code": false
      },
      {
        "text": "Background GC",
        "code": false
      },
      {
        "text": "Concurrent GC",
        "code": false
      }
    ],
    "answer": "Server GC",
    "explanation": {
      "text": "Server GC creates a separate heap and collector per CPU, trading some memory for throughput. Workstation GC is aimed at client applications.",
      "code": false
    }
  }
];

export const aspnetQuestions = [
  {
    "id": 1,
    "topic": "ASP.NET Core",
    "question": "How does ASP.NET Core execute middleware?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "In reverse registration order",
        "code": false
      },
      {
        "text": "In the order it is added to the pipeline",
        "code": false
      },
      {
        "text": "Alphabetically by class name",
        "code": false
      },
      {
        "text": "In parallel by default",
        "code": false
      }
    ],
    "answer": "In the order it is added to the pipeline",
    "explanation": {
      "text": "Middleware runs in the order registered. Each component can call the next one, then perform work after it returns.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "ASP.NET Core",
    "question": "Which attribute binds a JSON request body to an action parameter?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "[FromQuery]",
        "code": false
      },
      {
        "text": "[FromRoute]",
        "code": false
      },
      {
        "text": "[FromBody]",
        "code": false
      },
      {
        "text": "[FromHeader]",
        "code": false
      }
    ],
    "answer": "[FromBody]",
    "explanation": {
      "text": "[FromBody] uses the configured input formatter, such as System.Text.Json, to deserialize the request body.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "ASP.NET Core",
    "question": "What does the `[Authorize]` attribute do on a controller or action?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It encrypts the response",
        "code": false
      },
      {
        "text": "It requires the request to be authenticated, and optionally satisfy a policy",
        "code": false
      },
      {
        "text": "It automatically creates a JWT",
        "code": false
      },
      {
        "text": "It validates the request body",
        "code": false
      }
    ],
    "answer": "It requires the request to be authenticated, and optionally satisfy a policy",
    "explanation": {
      "text": "[Authorize] invokes the authentication and authorisation pipeline. You can add roles or policies to require more than just a valid identity.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "ASP.NET Core",
    "question": "Why use `IOptions<T>` for configuration?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It binds a configuration section to a typed object",
        "code": false
      },
      {
        "text": "It stores secrets in source control",
        "code": false
      },
      {
        "text": "It replaces dependency injection",
        "code": false
      },
      {
        "text": "It makes configuration mutable for every request",
        "code": false
      }
    ],
    "answer": "It binds a configuration section to a typed object",
    "explanation": {
      "text": "IOptions<T> binds a configuration section to a strongly typed class. IOptionsMonitor<T> can watch for changes, while IOptionsSnapshot<T> is scoped.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "ASP.NET Core",
    "question": "What should a `BackgroundService` do before resolving a scoped service?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Resolve it directly from the root provider",
        "code": false
      },
      {
        "text": "Create a scope with IServiceScopeFactory",
        "code": false
      },
      {
        "text": "Make the service singleton",
        "code": false
      },
      {
        "text": "Restart the request pipeline",
        "code": false
      }
    ],
    "answer": "Create a scope with IServiceScopeFactory",
    "explanation": {
      "text": "BackgroundService is a singleton. Resolving scoped services from the root provider can capture them incorrectly; create a scope and resolve inside it.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "ASP.NET Core",
    "question": "What is the role of `UseExceptionHandler` in ASP.NET Core?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It catches unhandled exceptions and lets you produce a controlled response",
        "code": false
      },
      {
        "text": "It logs every successful request",
        "code": false
      },
      {
        "text": "It validates model state automatically",
        "code": false
      },
      {
        "text": "It retries failed requests",
        "code": false
      }
    ],
    "answer": "It catches unhandled exceptions and lets you produce a controlled response",
    "explanation": {
      "text": "The exception handler middleware catches unhandled exceptions in the pipeline and can redirect or produce a safe error response without leaking details.",
      "code": false
    }
  }
];

export const angularQuestions = [
  {
    "id": 1,
    "topic": "Angular",
    "question": "What does `{{ title }}` do in an Angular template?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Declares a new component",
        "code": false
      },
      {
        "text": "Interpolates a component value into the view",
        "code": false
      },
      {
        "text": "Creates a route",
        "code": false
      },
      {
        "text": "Imports a module",
        "code": false
      }
    ],
    "answer": "Interpolates a component value into the view",
    "explanation": {
      "text": "Double braces are interpolation. Angular evaluates the expression and renders the result as text.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "Angular",
    "question": "Which Angular CLI command generates a new component?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "ng new component",
        "code": false
      },
      {
        "text": "ng generate component",
        "code": false
      },
      {
        "text": "ng add component",
        "code": false
      },
      {
        "text": "ng build --component",
        "code": false
      }
    ],
    "answer": "ng generate component",
    "explanation": {
      "text": "ng generate component (or ng g c) creates the component files and wires them into the application according to the project setup.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "Angular",
    "question": "Which RxJS operator is used to cancel the previous inner observable when a new value arrives?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "mergeMap",
        "code": false
      },
      {
        "text": "switchMap",
        "code": false
      },
      {
        "text": "concatMap",
        "code": false
      },
      {
        "text": "forkJoin",
        "code": false
      }
    ],
    "answer": "switchMap",
    "explanation": {
      "text": "switchMap unsubscribes from the previous inner observable when a new outer value arrives — common for type-ahead searches and route parameter changes.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "Angular",
    "question": "What is an Angular route guard used for?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Styling the routed component",
        "code": false
      },
      {
        "text": "Deciding whether navigation to a route can proceed",
        "code": false
      },
      {
        "text": "Compiling the template",
        "code": false
      },
      {
        "text": "Registering HTTP interceptors",
        "code": false
      }
    ],
    "answer": "Deciding whether navigation to a route can proceed",
    "explanation": {
      "text": "Route guards such as CanActivate decide whether a navigation is allowed, for example to protect a dashboard behind authentication.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "Angular",
    "question": "What is a `computed` signal in Angular?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A signal that writes to the server",
        "code": false
      },
      {
        "text": "A read-only derived value that recalculates when its signal dependencies change",
        "code": false
      },
      {
        "text": "A replacement for all RxJS operators",
        "code": false
      },
      {
        "text": "A global change detection mode",
        "code": false
      }
    ],
    "answer": "A read-only derived value that recalculates when its signal dependencies change",
    "explanation": {
      "text": "computed creates a lazily evaluated derived signal. Angular tracks the signals it reads and marks the computed value dirty when they change.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "Angular",
    "question": "Which statement best describes `ChangeDetectionStrategy.OnPush`?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "The component never re-renders",
        "code": false
      },
      {
        "text": "The component is checked only when explicitly triggered, such as an input change or an event",
        "code": false
      },
      {
        "text": "It disables all bindings",
        "code": false
      },
      {
        "text": "It forces a full page reload on every change",
        "code": false
      }
    ],
    "answer": "The component is checked only when explicitly triggered, such as an input change or an event",
    "explanation": {
      "text": "OnPush reduces change detection work by relying on inputs, events, async pipe emissions and explicit markForCheck/signal notifications rather than checking on every cycle.",
      "code": false
    }
  }
];

export const typescriptQuestions = [
  {
    "id": 1,
    "topic": "TypeScript",
    "question": "Which TypeScript construct is commonly used to describe the shape of an object?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "namespace",
        "code": false
      },
      {
        "text": "interface",
        "code": false
      },
      {
        "text": "decorator",
        "code": false
      },
      {
        "text": "enum",
        "code": false
      }
    ],
    "answer": "interface",
    "explanation": {
      "text": "An interface (or a type alias) describes an object shape. Interfaces are erased at runtime and exist only for static checking.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "TypeScript",
    "question": "What does `tsc --noEmit` do?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Runs the application without output",
        "code": false
      },
      {
        "text": "Type-checks the project without writing JavaScript files",
        "code": false
      },
      {
        "text": "Deletes all emitted files",
        "code": false
      },
      {
        "text": "Starts a development server",
        "code": false
      }
    ],
    "answer": "Type-checks the project without writing JavaScript files",
    "explanation": {
      "text": "tsc --noEmit performs type checking and skips file output. It is useful in CI when a bundler such as Next.js handles the actual build.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "TypeScript",
    "question": "Why is `unknown` generally safer than `any`?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It is faster at runtime",
        "code": false
      },
      {
        "text": "It requires narrowing before the value can be used",
        "code": false
      },
      {
        "text": "It cannot hold functions",
        "code": false
      },
      {
        "text": "It automatically converts values to strings",
        "code": false
      }
    ],
    "answer": "It requires narrowing before the value can be used",
    "explanation": {
      "text": "unknown keeps type safety because you must narrow it with a type guard before using it. any opts out of checking entirely.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "TypeScript",
    "question": "How does TypeScript narrow a discriminated union?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "By casting every member to any",
        "code": false
      },
      {
        "text": "By checking a shared literal property such as `kind`",
        "code": false
      },
      {
        "text": "By using only interfaces",
        "code": false
      },
      {
        "text": "By disabling strict mode",
        "code": false
      }
    ],
    "answer": "By checking a shared literal property such as `kind`",
    "explanation": {
      "text": "A shared literal property lets the compiler narrow the union in a switch or if branch. Combined with a never check, it also supports exhaustiveness checking.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "TypeScript",
    "question": "What does the conditional type `T extends string ? string[] : T[]` express?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A runtime if statement",
        "code": false
      },
      {
        "text": "A type chosen based on whether T is assignable to string",
        "code": false
      },
      {
        "text": "A mapped property of T",
        "code": false
      },
      {
        "text": "A generic function overload",
        "code": false
      }
    ],
    "answer": "A type chosen based on whether T is assignable to string",
    "explanation": {
      "text": "Conditional types select a type based on assignability. They are evaluated by the type checker and are often combined with infer or mapped types.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "TypeScript",
    "question": "What is the benefit of the `satisfies` operator?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It converts a value to a string",
        "code": false
      },
      {
        "text": "It validates a value against a type while preserving its narrower inferred type",
        "code": false
      },
      {
        "text": "It disables type checking for the expression",
        "code": false
      },
      {
        "text": "It makes all properties optional",
        "code": false
      }
    ],
    "answer": "It validates a value against a type while preserving its narrower inferred type",
    "explanation": {
      "text": "satisfies checks compatibility without widening the value to the target type, so literal keys and types remain available for later inference.",
      "code": false
    }
  }
];

export const sqlQuestions = [
  {
    "id": 1,
    "topic": "SQL",
    "question": "Which clause filters individual rows before grouping?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "HAVING",
        "code": false
      },
      {
        "text": "WHERE",
        "code": false
      },
      {
        "text": "ORDER BY",
        "code": false
      },
      {
        "text": "GROUP BY",
        "code": false
      }
    ],
    "answer": "WHERE",
    "explanation": {
      "text": "WHERE filters rows. HAVING filters groups after aggregation.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "SQL",
    "question": "What is a primary key used for?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "To uniquely identify each row in a table",
        "code": false
      },
      {
        "text": "To sort the table permanently",
        "code": false
      },
      {
        "text": "To encrypt a column",
        "code": false
      },
      {
        "text": "To create a foreign key automatically",
        "code": false
      }
    ],
    "answer": "To uniquely identify each row in a table",
    "explanation": {
      "text": "A primary key uniquely identifies a row and enforces uniqueness and non-null values on its columns.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "SQL",
    "question": "What does a LEFT JOIN return?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Only matching rows from both tables",
        "code": false
      },
      {
        "text": "All rows from the left table, with matches from the right where available",
        "code": false
      },
      {
        "text": "All rows from both tables regardless of matches",
        "code": false
      },
      {
        "text": "Only rows that exist in the right table",
        "code": false
      }
    ],
    "answer": "All rows from the left table, with matches from the right where available",
    "explanation": {
      "text": "LEFT JOIN preserves every row from the left table and fills right-side columns with NULL where no match exists.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "SQL",
    "question": "Which clause filters aggregated groups?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "WHERE",
        "code": false
      },
      {
        "text": "HAVING",
        "code": false
      },
      {
        "text": "LIMIT",
        "code": false
      },
      {
        "text": "DISTINCT",
        "code": false
      }
    ],
    "answer": "HAVING",
    "explanation": {
      "text": "HAVING is evaluated after GROUP BY, so it can filter on aggregate results such as COUNT(*) > 5.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "SQL",
    "question": "What does a clustered index determine?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "The physical order of rows in the table",
        "code": false
      },
      {
        "text": "The list of columns returned by SELECT *",
        "code": false
      },
      {
        "text": "The encryption key for a column",
        "code": false
      },
      {
        "text": "The query timeout",
        "code": false
      }
    ],
    "answer": "The physical order of rows in the table",
    "explanation": {
      "text": "A clustered index stores the table data in order of its key. A table can have at most one clustered index.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "SQL",
    "question": "What does `ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY CreatedAt)` do?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Removes duplicate customers",
        "code": false
      },
      {
        "text": "Assigns a sequential number to rows within each customer partition",
        "code": false
      },
      {
        "text": "Groups the result into one row per customer",
        "code": false
      },
      {
        "text": "Returns only the first row of the table",
        "code": false
      }
    ],
    "answer": "Assigns a sequential number to rows within each customer partition",
    "explanation": {
      "text": "ROW_NUMBER is a window function: it numbers rows inside each partition without collapsing the rows. A CTE can then filter, for example, the latest row per customer.",
      "code": false
    }
  }
];

export const azureQuestions = [
  {
    "id": 1,
    "topic": "Azure",
    "question": "What is an Azure resource group?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A logical container for related Azure resources",
        "code": false
      },
      {
        "text": "A physical data centre",
        "code": false
      },
      {
        "text": "A type of virtual machine",
        "code": false
      },
      {
        "text": "A subscription billing cycle",
        "code": false
      }
    ],
    "answer": "A logical container for related Azure resources",
    "explanation": {
      "text": "Resource groups organise resources for management, access control, deployment and lifecycle operations.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "Azure",
    "question": "Which Azure service is designed for storing unstructured objects such as files and images?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Azure SQL Database",
        "code": false
      },
      {
        "text": "Azure Blob Storage",
        "code": false
      },
      {
        "text": "Azure Functions",
        "code": false
      },
      {
        "text": "Azure Monitor",
        "code": false
      }
    ],
    "answer": "Azure Blob Storage",
    "explanation": {
      "text": "Blob Storage is object storage for unstructured data such as documents, images and backups.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "Azure",
    "question": "What is a managed identity used for?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "To let a resource authenticate to Azure services without storing credentials in code",
        "code": false
      },
      {
        "text": "To manage user passwords in Active Directory only",
        "code": false
      },
      {
        "text": "To replace a resource group",
        "code": false
      },
      {
        "text": "To create a public IP address",
        "code": false
      }
    ],
    "answer": "To let a resource authenticate to Azure services without storing credentials in code",
    "explanation": {
      "text": "Managed identities give Azure resources an identity in Microsoft Entra ID, so they can obtain tokens without secrets stored in code or configuration.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "Azure",
    "question": "Which Azure service is commonly used for serverless, event-driven execution?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Azure Functions",
        "code": false
      },
      {
        "text": "Azure Disk Storage",
        "code": false
      },
      {
        "text": "Azure Bastion",
        "code": false
      },
      {
        "text": "Azure DNS",
        "code": false
      }
    ],
    "answer": "Azure Functions",
    "explanation": {
      "text": "Azure Functions runs code in response to triggers such as HTTP requests, timers, queues or blob events.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "Azure",
    "question": "What is the main benefit of deployment slots in Azure App Service?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "They duplicate the database automatically",
        "code": false
      },
      {
        "text": "They allow a staged deployment to be warmed up and swapped into production",
        "code": false
      },
      {
        "text": "They remove the need for authentication",
        "code": false
      },
      {
        "text": "They make the app run without compute",
        "code": false
      }
    ],
    "answer": "They allow a staged deployment to be warmed up and swapped into production",
    "explanation": {
      "text": "Staging slots let you deploy and warm up a new version, then swap it into production with minimal downtime and a fast rollback path.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "Azure",
    "question": "What does an Azure Private Endpoint provide?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A public IP address for a PaaS service",
        "code": false
      },
      {
        "text": "A private IP address in a virtual network for connecting to a supported Azure service",
        "code": false
      },
      {
        "text": "A VPN client for developers",
        "code": false
      },
      {
        "text": "An automatic DNS zone transfer",
        "code": false
      }
    ],
    "answer": "A private IP address in a virtual network for connecting to a supported Azure service",
    "explanation": {
      "text": "A private endpoint maps a supported PaaS service into a subnet via a private IP, so traffic can stay on the private network. DNS configuration is part of the design.",
      "code": false
    }
  }
];

export const microservicesQuestions = [
  {
    "id": 1,
    "topic": "Microservices",
    "question": "What is a defining characteristic of a microservice?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It must share one database with every other service",
        "code": false
      },
      {
        "text": "It can be developed, deployed and scaled independently",
        "code": false
      },
      {
        "text": "It must be written in a different language from other services",
        "code": false
      },
      {
        "text": "It runs only on Kubernetes",
        "code": false
      }
    ],
    "answer": "It can be developed, deployed and scaled independently",
    "explanation": {
      "text": "Independent deployability is a core goal. Services own their boundaries and can evolve without a single release train.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "Microservices",
    "question": "What is the typical role of an API gateway?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "To store every service's database",
        "code": false
      },
      {
        "text": "To provide a single entry point for routing, authentication and cross-cutting concerns",
        "code": false
      },
      {
        "text": "To compile the services",
        "code": false
      },
      {
        "text": "To replace service discovery entirely",
        "code": false
      }
    ],
    "answer": "To provide a single entry point for routing, authentication and cross-cutting concerns",
    "explanation": {
      "text": "A gateway fronts the services, handling concerns such as routing, authentication, rate limiting and sometimes response aggregation.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "Microservices",
    "question": "What does a circuit breaker do?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It permanently deletes a failing service",
        "code": false
      },
      {
        "text": "It stops sending requests to a failing dependency for a period and fails fast",
        "code": false
      },
      {
        "text": "It encrypts service-to-service traffic",
        "code": false
      },
      {
        "text": "It guarantees exactly-once delivery",
        "code": false
      }
    ],
    "answer": "It stops sending requests to a failing dependency for a period and fails fast",
    "explanation": {
      "text": "A circuit breaker prevents a failing dependency from consuming all resources. It opens after repeated failures, then probes recovery in a half-open state.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "Microservices",
    "question": "Why is idempotency important for service APIs?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It makes every request faster",
        "code": false
      },
      {
        "text": "Retries of the same request can be handled without duplicating side effects",
        "code": false
      },
      {
        "text": "It removes the need for authentication",
        "code": false
      },
      {
        "text": "It allows one database for all services",
        "code": false
      }
    ],
    "answer": "Retries of the same request can be handled without duplicating side effects",
    "explanation": {
      "text": "With retries and at-least-once messaging, the same request can arrive more than once. Idempotency keys or natural keys prevent duplicate orders, payments or events.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "Microservices",
    "question": "What problem does the transactional outbox pattern solve?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "It makes a database transaction span multiple services",
        "code": false
      },
      {
        "text": "It avoids the dual-write problem by storing an event with the data change, then publishing it",
        "code": false
      },
      {
        "text": "It removes the need for a message broker",
        "code": false
      },
      {
        "text": "It guarantees low latency for all consumers",
        "code": false
      }
    ],
    "answer": "It avoids the dual-write problem by storing an event with the data change, then publishing it",
    "explanation": {
      "text": "The outbox writes the domain change and an event record in one local transaction. A relay publishes the event later, avoiding an inconsistent write to a database and a broker.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "Microservices",
    "question": "How does a saga coordinate a distributed business transaction?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "With a single two-phase commit across all services",
        "code": false
      },
      {
        "text": "Through local transactions and compensating actions when a step fails",
        "code": false
      },
      {
        "text": "By locking all service databases for the whole request",
        "code": false
      },
      {
        "text": "By retrying forever until every step succeeds",
        "code": false
      }
    ],
    "answer": "Through local transactions and compensating actions when a step fails",
    "explanation": {
      "text": "A saga models a sequence of local transactions. If a step fails, previously completed steps are compensated. The result is eventual consistency rather than a global lock.",
      "code": false
    }
  }
];

export const dataQuestions = [
  {
    "id": 1,
    "topic": "Data Engineering",
    "question": "What does ETL stand for?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Extract, Transform, Load",
        "code": false
      },
      {
        "text": "Evaluate, Test, Launch",
        "code": false
      },
      {
        "text": "Export, Transfer, Lock",
        "code": false
      },
      {
        "text": "Encode, Transmit, Log",
        "code": false
      }
    ],
    "answer": "Extract, Transform, Load",
    "explanation": {
      "text": "ETL extracts data from sources, transforms it into a usable shape, and loads it into a target such as a warehouse or lakehouse.",
      "code": false
    }
  },
  {
    "id": 2,
    "topic": "Data Engineering",
    "question": "What is Power BI primarily used for?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Container orchestration",
        "code": false
      },
      {
        "text": "Business intelligence reports and dashboards",
        "code": false
      },
      {
        "text": "Source control",
        "code": false
      },
      {
        "text": "Managing virtual machines",
        "code": false
      }
    ],
    "answer": "Business intelligence reports and dashboards",
    "explanation": {
      "text": "Power BI connects to data sources, models them and presents interactive reports and dashboards for business analysis.",
      "code": false
    }
  },
  {
    "id": 3,
    "topic": "Data Engineering",
    "question": "What is a star schema?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A schema with only one table",
        "code": false
      },
      {
        "text": "A central fact table connected to dimension tables",
        "code": false
      },
      {
        "text": "A graph database model",
        "code": false
      },
      {
        "text": "A schema with no relationships",
        "code": false
      }
    ],
    "answer": "A central fact table connected to dimension tables",
    "explanation": {
      "text": "A star schema keeps measurable facts in a fact table and descriptive context in dimensions. It is simple for analysts and query engines to navigate.",
      "code": false
    }
  },
  {
    "id": 4,
    "topic": "Data Engineering",
    "question": "What is the purpose of a watermark in an incremental data load?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "To render a loading animation",
        "code": false
      },
      {
        "text": "To track the last successfully processed point so only newer data is loaded",
        "code": false
      },
      {
        "text": "To encrypt the destination table",
        "code": false
      },
      {
        "text": "To delete all history on every run",
        "code": false
      }
    ],
    "answer": "To track the last successfully processed point so only newer data is loaded",
    "explanation": {
      "text": "A watermark such as a modified timestamp or sequence ID lets a pipeline load only new or changed records instead of the full dataset.",
      "code": false
    }
  },
  {
    "id": 5,
    "topic": "Data Engineering",
    "question": "What does a Type 2 slowly changing dimension preserve?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "Only the latest value of each attribute",
        "code": false
      },
      {
        "text": "Historical versions of a record with effective dates or a current flag",
        "code": false
      },
      {
        "text": "Only deleted records",
        "code": false
      },
      {
        "text": "A single aggregate total",
        "code": false
      }
    ],
    "answer": "Historical versions of a record with effective dates or a current flag",
    "explanation": {
      "text": "SCD Type 2 adds a new row for each change and tracks validity, so reports can reconstruct the state of a dimension at a point in time.",
      "code": false
    }
  },
  {
    "id": 6,
    "topic": "Data Engineering",
    "question": "What is the medallion architecture in a lakehouse?",
    "code": false,
    "language": false,
    "options": [
      {
        "text": "A visual theme for dashboards",
        "code": false
      },
      {
        "text": "Bronze, Silver and Gold layers that progressively refine data",
        "code": false
      },
      {
        "text": "A replication topology with three regions",
        "code": false
      },
      {
        "text": "A type of SQL index",
        "code": false
      }
    ],
    "answer": "Bronze, Silver and Gold layers that progressively refine data",
    "explanation": {
      "text": "Bronze holds raw ingested data, Silver holds cleaned and conformed data, and Gold holds curated, business-ready tables for reporting.",
      "code": false
    }
  }
];

export const adhavanQuizTopics = [
  {
    key: "csharp",
    name: "C#",
    description: "Types, async, records and the language details interviews love.",
    questions: csharpQuestions,
  },
  {
    key: "dotnet",
    name: ".NET",
    description: "The runtime, CLI, dependency injection and the garbage collector.",
    questions: dotnetQuestions,
  },
  {
    key: "aspnet",
    name: "ASP.NET Core",
    description: "Middleware, model binding, configuration and request handling.",
    questions: aspnetQuestions,
  },
  {
    key: "angular",
    name: "Angular",
    description: "Components, RxJS, routing and modern change detection.",
    questions: angularQuestions,
  },
  {
    key: "typescript",
    name: "TypeScript",
    description: "Narrowing, generics, unions and the type system at work.",
    questions: typescriptQuestions,
  },
  {
    key: "sql",
    name: "SQL",
    description: "Joins, indexes, grouping and execution-plan thinking.",
    questions: sqlQuestions,
  },
  {
    key: "azure",
    name: "Azure",
    description: "Resource groups, Functions, identity and deployment patterns.",
    questions: azureQuestions,
  },
  {
    key: "microservices",
    name: "Microservices",
    description: "Gateways, sagas, idempotency and distributed failure.",
    questions: microservicesQuestions,
  },
  {
    key: "data",
    name: "Data Engineering",
    description: "Pipelines, modelling, Fabric concepts and incremental loads.",
    questions: dataQuestions,
  },
];
