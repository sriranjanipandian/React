const parent = React.createElement(
    "div",
    {id:"parent"},
    [React.createElement(
        "div",
        {id:"child1"},
        [React.createElement("h1",{},"Welcome to Nested Element"),
        React.createElement("h2",{},"Welcome to Nested Element")]

    ),
    React.createElement( 
        "div",
        {id:"child2"},
        [React.createElement("h1",{},"Welcome to Nested Element"),
        React.createElement("h2",{},"Welcome to Nested Element")]

    )
]
);
console.log(parent);
//const para = React.createElement("p",{id : "heading"},"God jesus will help me to become react developer");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);