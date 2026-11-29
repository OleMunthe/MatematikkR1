(() => {

    const root =
        document.querySelector("#eksponentialfunksjon");

    if (!root) return;

    const canvas = root.querySelector("#efCanvas");
    const ctx = canvas.getContext("2d");


    // HTML-elementer

    const sliderX = root.querySelector("#efX");

    const xVerdi = root.querySelector("#efXVerdi");
    const yVerdi = root.querySelector("#efYVerdi");

    const stigningstall =
        root.querySelector("#efStigningstall");

    const tangentlikning =
        root.querySelector("#efTangentlikning");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // ----------------------------------------
    // KOORDINATSYSTEM
    // ----------------------------------------

    const xMin = -2;
    const xMax = 2;

    const yMin = -1;
    const yMax = 8;

    const venstre = 35;
    const hoyre = W - 25;

    const topp = 20;
    const bunn = H - 25;

    const xSkala =
        (hoyre - venstre) / (xMax - xMin);

    const ySkala =
        (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#2563eb";
    const tangentFarge = "#dc2626";

    const akseFarge = "#334155";
    const rutenettFarge = "#e2e8f0";
    const hjelpelinjeFarge = "#94a3b8";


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
    // FUNKSJON OG DERIVERT
    // ----------------------------------------

    function f(x) {

        return Math.exp(x);
    }

    function derivert(x) {

        return Math.exp(x);
    }


    // ----------------------------------------
    // TANGENT
    // ----------------------------------------

    function tangent(x, x0) {

        return derivert(x0) * (x - x0) + f(x0);
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall, desimaler = 3) {

        if (Math.abs(tall) < 0.5 * 10 ** (-desimaler)) {

            tall = 0;
        }

        return tall.toLocaleString("nb-NO", {

            minimumFractionDigits: 0,
            maximumFractionDigits: desimaler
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

        for (let y = yMin; y <= yMax; y++) {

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

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) - 4
        );

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) + 4
        );

        ctx.closePath();
        ctx.fill();


        // Pilspiss på y-aksen

        ctx.beginPath();

        ctx.moveTo(X(0), Y(yMax));

        ctx.lineTo(
            X(0) - 4,
            Y(yMax) + 9
        );

        ctx.lineTo(
            X(0) + 4,
            Y(yMax) + 9
        );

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
            X(0) + 12,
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

        for (let x = xMin; x <= xMax; x += 0.5) {

            if (x === 0) continue;

            ctx.fillText(
                formatTall(x),
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = yMin; y <= yMax; y++) {

            if (y === 0) continue;

            ctx.fillText(
                formatTall(y),
                X(0) - 9,
                Y(y)
            );
        }


        // Origo

        ctx.fillText(
            "0",
            X(0) - 9,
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
    // TEGN EKSPONENTIALFUNKSJONEN
    // ----------------------------------------

    function tegnGraf() {

        ctx.save();

        klippGrafikk();

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 1000;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter * (xMax - xMin);

            const y = f(x);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN TANGENTEN
    // ----------------------------------------

    function tegnTangent(x0) {

        ctx.save();

        klippGrafikk();

        tegnLinje(
            xMin, tangent(xMin, x0),
            xMax, tangent(xMax, x0),
            tangentFarge, 2.5
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN HJELPELINJER
    // ----------------------------------------

    function tegnHjelpelinjer(x0, y0) {

        ctx.save();

        ctx.setLineDash([5, 5]);

        // Vertikal hjelpelinje

        tegnLinje(
            x0, 0,
            x0, y0,
            hjelpelinjeFarge, 1.5
        );


        // Horisontal hjelpelinje

        tegnLinje(
            0, y0,
            x0, y0,
            hjelpelinjeFarge, 1.5
        );

        ctx.restore();
    }


    // ----------------------------------------
    // TEGN TANGERINGSPUNKTET
    // ----------------------------------------

    function tegnPunkt(x0, y0) {

        ctx.fillStyle = tangentFarge;

        ctx.beginPath();

        ctx.arc(
            X(x0),
            Y(y0),
            5,
            0,
            2 * Math.PI
        );

        ctx.fill();
    }


    // ----------------------------------------
    // OPPDATER VERDIER OG TANGENTLIKNING
    // ----------------------------------------

    function oppdaterVerdier(x0, y0) {

        const a = derivert(x0);
        const b = y0 - a * x0;


        // Verdier under glideren

        xVerdi.textContent =
            formatTall(x0, 2);

        yVerdi.textContent =
            formatTall(y0);

        stigningstall.textContent =
            formatTall(a);


        // Tangentens likning på formen y = ax + b

        const avrundetA = Number(a.toFixed(3));
        const avrundetB = Number(b.toFixed(3));

        let uttrykk = "<i>y</i> ≈ ";

        if (avrundetA !== 1) {

            uttrykk += formatTall(avrundetA);
        }

        uttrykk += "<i>x</i>";

        if (avrundetB > 0) {

            uttrykk +=
                " + " + formatTall(avrundetB);

        } else if (avrundetB < 0) {

            uttrykk +=
                " − " + formatTall(-avrundetB);
        }


        // Eksakt tangentlikning ved x = 0

        if (x0 === 0) {

            uttrykk = "<i>y</i> = <i>x</i> + 1";
        }

        tangentlikning.innerHTML = uttrykk;
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const x0 = Number(sliderX.value);
        const y0 = f(x0);


        // Oppdater verdiene

        oppdaterVerdier(x0, y0);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Tegn koordinatsystem

        tegnRutenett();
        tegnAkser();
        tegnTall();


        // Tegn hjelpelinjer

        tegnHjelpelinjer(x0, y0);


        // Tegn graf og tangent

        tegnGraf();
        tegnTangent(x0);


        // Marker tangeringspunktet

        tegnPunkt(x0, y0);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderX.addEventListener("input", draw);

    draw();

})();