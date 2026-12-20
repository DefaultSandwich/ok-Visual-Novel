
let scriptCache
let label = "start"
let labelID = 0
let lineID = 0
let script

async function fetchScript() {
    //temporarily using scriptJson until parser is ready
    const url = "./storyAssets/scriptJSON.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        // remember to switch back to .text()
        scriptCache = await response.json();
        console.log(scriptCache);

        //await parseScript();
        script = scriptCache
        await loadCommand();

    } catch (error) {
        console.error(error.message);
    }
}



// function parseScript() {
// //temporarily disabled for now, json file directly used in the meantime
//     script = scriptCache
//         .trim()
//         .split("\n")
//         .map(line => {
//             line = line.trim();

//             if (line.startsWith('"') && line.endsWith('"')) {
//                 return {
//                     type: "say",
//                     content: line.slice(1, -1)
//                 };
//             }

//             return
//             parseCommand(line);



//         });
//     console.log(script)


// }

// function parseCommand(line) {
//     let command = line



//     return {
//         type: "command",
//         command: line[0],
//         content: line[1]
//     };
// }



function loadDialogue() {


    document.getElementById("dialogue").innerHTML = script[labelID][lineID]["text"];

}

function nextLine() {
    //Increase line by one
    lineID++

    loadCommand()



}

function loadCommand(depth) {

    let labelID = script.indexOf(label)

    //check excessive recursion
    if (depth > 5) {
        console.warn("excessive recursion detected")
        return
    }



    //switch based on command
    switch (script[labelID][lineID]["command"]) {
        case "say":
            loadDialogue()
            break
            ;
        case "show":
            showObject()
            lineID++
            loadCommand(depth++)

            break
            ;
        case "hide":
            hideObject()
            lineID++
            loadCommand(depth++)

            break
            ;
        case "jump":

            label = script[labelID][lineID]["label"]
            lineID = 0
            loadCommand(depth++)
            break

            ;
        case "return":
            document.location = "./index.html"
            break
            ;
    }
}

function showObject() {
    document.getElementById(script[labelID][lineID]["object"]).hidden = false

    let img = "./storyAssets/sprites/"
    img += script[label][lineID]["object"]
    img += " "
    img += script[label][lineID]["variant"]
    img += ".png"

    document.getElementById(script[labelID][lineID]["object"]).src = img

}

function hideObject() {
    document.getElementById(script[labelID][lineID]["object"]).hidden = true
}



let UIvisible = true

function toggleUI() {
    UIvisible = !UIvisible

    document.getElementById("ui").hidden = !UIvisible
}

function runCommand(command) {
    console.log(command)
}