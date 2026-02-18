function add(value) {
        document.getElementById("display").value += value;
    }

    function calculate() {
        try{
            let result = eval(document.getElementById("display").value);
            showResult(result);
        }
        catch(e) {
            document.getElementById("display").value="А попроще?";
        }
        
    }

    function clearDisplay() {
        document.getElementById("display").value = "";
    }

function sin() {
    let x = Number(document.getElementById("display").value);
    showResult(Math.sin(x));
}

function cos() {
    let x = Number(document.getElementById("display").value);
    showResult(Math.cos(x));
}

function square() {
    let x = Number(document.getElementById("display").value);
    showResult(x * x);
}

function cube() {
    let x = Number(document.getElementById("display").value);
    showResult(x * x * x);
}

function sqrt() {
    let x = Number(document.getElementById("display").value);
    showResult(Math.sqrt(x));
}

function log() {
    let x = Number(document.getElementById("display").value);
    showResult(Math.log10(x));
}


    function death() {
        document.body.style.background='rgb(233, 163, 250)';
        const buttons = document.querySelectorAll('button');
        buttons.forEach(b => {
            b.style.background='rgb(163, 72, 185)';
        });
        document.querySelector('.calculator').style.background='rgb(212, 110, 238)';
    }

    function showResult(result) {
    if (Number.isNaN(result) || !Number.isFinite(result)) {
        document.getElementById("display").value = "Зачем вы написали это?";
    } else {
        document.getElementById("display").value = result;
    }
}