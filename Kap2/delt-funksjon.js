(() => {

    const root = document.querySelector("#delt-funksjon");
    if (!root) return;

    const canvas = root.querySelector("#dfCanvas");
    const ctx = canvas.getContext("2d");


    // HTML-elementer

    const sliderA = root.querySelector("#dfA");
    const verdiA = root.querySelector("#dfAVerdi");

    const grense1 = root.querySelector("#dfGrense1");
    const grense2 = root.querySelector("#dfGrense2");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // ----------------------------------------
    // KOORDINATSYSTEM
    // ----------------------------------------

    const xMin = -0.5;
    const xMax = 6.5;

    const yMin = -1.5;
    const yMax = 4.5;

    const venstre = 25;
    const hoyre = W - 20;

    const topp = 15;
    const bunn = H - 20;

    const xSkala =
        (hoyre - venstre) / (xMax - xMin);

    const ySkala =
        (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#27805b";
    const akseFarge = "#334155";
    const rutenettFarge = "#e2e8f0";
    const delingsFarge = "#94a3b8";


    // ----------------------------------------
    // KOORDINATER
    // ----------------------------------------

    function X(x) {

        return venstre + (x - xMin) * xSkala;
    }

    function Y(y) {

        return bunn - (y - yMin) * ySkala;
    }


    // ----------------------------------------
    // FUNKSJONENE
    // ----------------------------------------

    function f1(x) {

        return -0.5 * x + 3;
    }

    function f2(x) {

        return -x * x + 5 * x - 3;
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall) {

        return tall.toLocaleString("nb-NO", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
    }


    // ----------------------------------------
    // TEGN LINJE
    // ----------------------------------------

    function tegnLinje(x1, y1, x2, y2, farge, bredde) {

        ctx.strokeStyle = farge;
        ctx.lineWidth = bredde;

        ctx.beginPath();

        ctx.moveTo(X(x1), Y(y1));
        ctx.lineTo(X(x2), Y(y2));

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN RUTENETT
    // ----------------------------------------

    function tegnRutenett() {

        for (let x = xMin; x <= xMax; x += 0.5) {

            tegnLinje(
                x, yMin,
                x, yMax,
                rutenettFarge, 0.8
            );
        }

        for (let y = yMin; y <= yMax; y += 0.5) {

            tegnLinje(
                xMin, y,
                xMax, y,
                rutenettFarge, 0.8
            );
        }
    }


    // ----------------------------------------
    // TEGN AKSER
    // ----------------------------------------

    function tegnAkser() {

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );

        tegnLinje(
            0, yMin,
            0, yMax,
            akseFarge, 1.5
        );


        // Pilspiss på x-aksen

        ctx.fillStyle = akseFarge;

        ctx.beginPath();

        ctx.moveTo(X(xMax), Y(0));
        ctx.lineTo(X(xMax) - 9, Y(0) - 4);
        ctx.lineTo(X(xMax) - 9, Y(0) + 4);

        ctx.closePath();
        ctx.fill();


        // Pilspiss på y-aksen

        ctx.beginPath();

        ctx.moveTo(X(0), Y(yMax));
        ctx.lineTo(X(0) - 4, Y(yMax) + 9);
        ctx.lineTo(X(0) + 4, Y(yMax) + 9);

        ctx.closePath();
        ctx.fill();


        // Aksenavn

        ctx.font = "italic 17px Georgia";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";

        ctx.fillText(
            "x",
            X(xMax) - 10,
            Y(0) - 12
        );

        ctx.fillText(
            "y",
            X(0) + 10,
            Y(yMax) + 12
        );
    }


    // ----------------------------------------
    // TALL PÅ AKSENE
    // ----------------------------------------

    function tegnTall() {

        ctx.fillStyle = akseFarge;
        ctx.font = "13px Arial";


        // x-aksen

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        for (let x = 0.5; x <= xMax; x += 0.5) {

            ctx.fillText(
                formatTall(x),
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = -1; y <= 4; y++) {

            if (y === 0) continue;

            ctx.fillText(
                formatTall(y),
                X(0) - 8,
                Y(y)
            );
        }


        // Origo

        ctx.fillText(
            "0",
            X(0) - 8,
            Y(0) + 12
        );
    }


    // ----------------------------------------
    // BEGRENS TEGNEOMRÅDET
    // ----------------------------------------

    function klippGrafikk() {

        ctx.beginPath();

        ctx.rect(
            venstre,
            topp,
            hoyre - venstre,
            bunn - topp
        );

        ctx.clip();
    }


    // ----------------------------------------
    // TEGN DELINGSPUNKTET
    // ----------------------------------------

    function tegnDelingslinje(a) {

        ctx.save();

        ctx.setLineDash([5, 5]);

        tegnLinje(
            a, yMin,
            a, yMax,
            delingsFarge, 1.5
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN EN FUNKSJONSDEL
    // ----------------------------------------

    function tegnFunksjonsdel(f, fra, til) {

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 600;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                fra + i / antallPunkter * (til - fra);

            const y = f(x);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN DEN DELTE FUNKSJONEN
    // ----------------------------------------

    function tegnGraf(a) {

        ctx.save();

        klippGrafikk();


        // Rett linje for x < a

        tegnFunksjonsdel(
            f1,
            xMin,
            a
        );


        // Parabel for x >= a

        tegnFunksjonsdel(
            f2,
            a,
            xMax
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN ÅPENT ELLER FYLT PUNKT
    // ----------------------------------------

    function tegnPunkt(x, y, fylt) {

        if (y < yMin || y > yMax) return;

        ctx.beginPath();

        ctx.arc(
            X(x),
            Y(y),
            4.5,
            0,
            2 * Math.PI
        );

        ctx.fillStyle =
            fylt ? grafFarge : "white";

        ctx.fill();

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 2;

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN ENDEPUNKTENE
    // ----------------------------------------

    function tegnEndepunkter(a) {

        // Åpent punkt: x < a

        tegnPunkt(
            a,
            f1(a),
            false
        );


        // Fylt punkt: x >= a

        tegnPunkt(
            a,
            f2(a),
            true
        );
    }


    // ----------------------------------------
    // OPPDATER FUNKSJONSUTTRYKKET
    // ----------------------------------------

    function oppdaterVerdier(a) {

        verdiA.textContent = formatTall(a);

        grense1.textContent = formatTall(a);
        grense2.textContent = formatTall(a);
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const a = Number(sliderA.value);


        // Oppdater funksjonsuttrykket

        oppdaterVerdier(a);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Koordinatsystem

        tegnRutenett();
        tegnDelingslinje(a);
        tegnAkser();
        tegnTall();


        // Funksjonsgraf

        tegnGraf(a);
        tegnEndepunkter(a);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderA.addEventListener("input", draw);


    // Starttilstand

    draw();

})();