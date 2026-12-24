(function () {
  function erfc(x) {
    const z = Math.abs(x);
    const t = 1.0 / (1.0 + 0.5 * z);
    const ans =
      t *
      Math.exp(
        -z * z -
          1.26551223 +
          t *
            (1.00002368 +
              t *
                (0.37409196 +
                  t *
                    (0.09678418 +
                      t *
                        (-0.18628806 +
                          t *
                            (0.27886807 +
                              t *
                                (-1.13520398 +
                                  t *
                                    (1.48851587 +
                                      t * (-0.82215223 + t * 0.17087277))))))))
      );
    return x >= 0 ? ans : 2.0 - ans;
  }

  function normTail(z) {
    return 0.5 * erfc(z / Math.SQRT2);
  }

  function computeStackAndCpk() {
    const t1 = parseFloat(document.getElementById('gdt-t1')?.value) || 0;
    const t2 = parseFloat(document.getElementById('gdt-t2')?.value) || 0;
    const t3 = parseFloat(document.getElementById('gdt-t3')?.value) || 0;
    const t4 = parseFloat(document.getElementById('gdt-t4')?.value) || 0;

    const thick = Math.max(0.05, parseFloat(document.getElementById('gdt-thick')?.value) || 0.8);
    const radius = Math.max(0.05, parseFloat(document.getElementById('gdt-radius')?.value) || 0.8);
    const kFactor = Math.min(0.5, Math.max(0.2, parseFloat(document.getElementById('gdt-kfactor')?.value) || 0.38));
    const angle = Math.min(179, Math.max(1, parseFloat(document.getElementById('gdt-angle')?.value) || 90));
    const springback = parseFloat(document.getElementById('gdt-springback')?.value) || 1.8;

    const wc = Math.abs(t1) + Math.abs(t2) + Math.abs(t3) + Math.abs(t4);
    const rss = Math.sqrt(t1 * t1 + t2 * t2 + t3 * t3 + t4 * t4);
    const benderRss = 1.5 * rss;

    const ba = (Math.PI / 180) * angle * (radius + kFactor * thick);
    const dieAngle = angle + springback;

    const usl = parseFloat(document.getElementById('gdt-usl')?.value) || 90.5;
    const lsl = parseFloat(document.getElementById('gdt-lsl')?.value) || 89.5;
    const mean = parseFloat(document.getElementById('gdt-mean')?.value) || 90.05;
    const sigma = Math.max(0.0001, parseFloat(document.getElementById('gdt-sigma')?.value) || 0.10);

    const cp = (usl - lsl) / (6 * sigma);
    const cpu = (usl - mean) / (3 * sigma);
    const cpl = (mean - lsl) / (3 * sigma);
    const cpk = Math.min(cpu, cpl);

    const zUpper = (usl - mean) / sigma;
    const zLower = (mean - lsl) / sigma;
    const pDefect = Math.max(0, normTail(zUpper) + normTail(zLower));
    const ppm = Math.round(pDefect * 1e6);

    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };

    set('gdt-out-wc', '+/-' + wc.toFixed(3) + ' mm');
    set('gdt-out-rss', '+/-' + rss.toFixed(3) + ' mm');
    set('gdt-out-brss', '+/-' + benderRss.toFixed(3) + ' mm');
    set('gdt-out-ba', ba.toFixed(3) + ' mm (Die ' + dieAngle.toFixed(1) + ' deg)');
    const cpkRounded = Number(cpk.toFixed(2));
    set('gdt-out-cp', cp.toFixed(2));
    set('gdt-out-cpk', cpkRounded.toFixed(2));
    set('gdt-out-ppm', ppm.toLocaleString('en-US') + ' PPM');
    set('gdt-out-verdict', cpkRounded >= 1.67 ? 'PPAP Capable (>=1.67)' : cpkRounded >= 1.33 ? 'Ongoing Acceptable (>=1.33)' : 'Incapable (<1.33)');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = document.getElementById('gdt-calc-root');
    if (!root) return;
    root.querySelectorAll('input').forEach(function (inp) {
      inp.addEventListener('input', computeStackAndCpk);
    });
    computeStackAndCpk();
  });
})();
