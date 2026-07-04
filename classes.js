"use strict";
// DO NOT MODIFY .JS FILES, ONLY EDIT .TS SOURCE FILES
function rgb2hsl(r, g, b) {
    (r /= 255), (g /= 255), (b /= 255);
    const vmax = Math.max(r, g, b), vmin = Math.min(r, g, b);
    let h, s, l = (vmax + vmin) / 2;
    if (vmax === vmin) {
        return [0, 0, l]; // achromatic
    }
    const d = vmax - vmin;
    s = l > 0.5 ? d / (2 - vmax - vmin) : d / (vmax + vmin);
    if (vmax === r)
        h = (g - b) / d + (g < b ? 6 : 0);
    if (vmax === g)
        h = (b - r) / d + 2;
    if (vmax === b)
        h = (r - g) / d + 4;
    h /= 6;
    return [h, s, l];
}
class Color {
    name;
    rgb;
    hex;
    rgba;
    hsla;
    hsl;
    constructor(name, r, g, b, a = 1) {
        this.name = name;
        this.rgb = { r: r, g: g, b: b, str: `rgb(${r},${g},${b})` };
        this.hex = {
            str: "#" +
                ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1),
        };
        this.rgba = {
            r: r,
            g: g,
            b: b,
            a: a,
            str: `rgba(${r},${g},${b},${a})`,
        };
        const [h, s, l] = rgb2hsl(r, g, b);
        this.hsl = {
            h: h,
            s: s,
            l: l,
            str: `hsl(${h * 100},${s * 100}%,${l * 100}%)`,
        };
        this.hsla = {
            h: h,
            s: s,
            l: l,
            a: a,
            str: `hsla(${h},${s * 100}%,${l * 100}%,${a})`,
        };
    }
    applyToElement(element, area = "bg") {
        switch (area) {
            case "bg":
                element.style.backgroundColor = this.rgba.str;
            case "color":
                element.style.color = this.rgba.str;
        }
    }
    hex2rgba(hex) {
        hex = hex.replace(/^#/, "");
        let r, g, b, a = 1;
        // Handle 3-digit hex codes (e.g., #fff)
        if (hex.length === 3) {
            hex = hex
                .split("")
                .map((char) => char + char)
                .join("");
        }
        // Handle 4-digit hex codes with alpha (e.g., #ffff)
        if (hex.length === 4) {
            hex = hex
                .split("")
                .map((char) => char + char)
                .join("");
        }
        // Parse RGB values
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
        // Parse alpha if present (8-digit hex)
        if (hex.length === 8) {
            a = parseInt(hex.substring(6, 8), 16) / 255;
        }
        return { r, g, b, a };
    }
    rgba2hex(r, g, b, a) {
        let red = Math.max(0, Math.min(255, Math.round(r)));
        let gre = Math.max(0, Math.min(255, Math.round(g)));
        let blu = Math.max(0, Math.min(255, Math.round(b)));
        let alp = Math.max(0, Math.min(1, a));
        // Convert to hex
        const rHex = red.toString(16).padStart(2, "0");
        const gHex = gre.toString(16).padStart(2, "0");
        const bHex = blu.toString(16).padStart(2, "0");
        // Include alpha if not fully opaque
        if (a < 1) {
            const aHex = Math.round(alp * 255)
                .toString(16)
                .padStart(2, "0");
            return `#${rHex}${gHex}${bHex}${aHex}`;
        }
        return `#${rHex}${gHex}${bHex}`;
    }
    rgba2Hsla(r, g, b, a = 1) {
        r /= 255;
        g /= 255;
        b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;
        let h = 0;
        let s = 0;
        let l = (max + min) / 2;
        if (delta !== 0) {
            s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
            switch (max) {
                case r:
                    h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
                    break;
                case g:
                    h = ((b - r) / delta + 2) / 6;
                    break;
                case b:
                    h = ((r - g) / delta + 4) / 6;
                    break;
            }
        }
        h = Math.round(h * 360);
        s = Math.round(s * 100);
        l = Math.round(l * 100);
        return { h, s, l, a };
    }
    hsla2Rgba(h, s, l, a = 1) {
        h = h / 360;
        s = s / 100;
        l = l / 100;
        let r, g, b;
        if (s === 0) {
            r = g = b = l;
        }
        else {
            const hue2rgb = (p, q, t) => {
                if (t < 0)
                    t += 1;
                if (t > 1)
                    t -= 1;
                if (t < 1 / 6)
                    return p + (q - p) * 6 * t;
                if (t < 1 / 2)
                    return q;
                if (t < 2 / 3)
                    return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }
        r = Math.round(r * 255);
        g = Math.round(g * 255);
        b = Math.round(b * 255);
        return { r, g, b, a };
    }
    hex2Rgba(hex) {
        hex = hex.replace(/^#/, "");
        let r, g, b, a = 1;
        if (hex.length === 3) {
            hex = hex
                .split("")
                .map((char) => char + char)
                .join("");
        }
        if (hex.length === 4) {
            hex = hex
                .split("")
                .map((char) => char + char)
                .join("");
        }
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
        if (hex.length === 8) {
            a = parseInt(hex.substring(6, 8), 16) / 255;
        }
        return { r, g, b, a };
    }
    rgba2Hex(r, g, b, a = 1) {
        r = Math.max(0, Math.min(255, Math.round(r)));
        g = Math.max(0, Math.min(255, Math.round(g)));
        b = Math.max(0, Math.min(255, Math.round(b)));
        a = Math.max(0, Math.min(1, a));
        const rHex = r.toString(16).padStart(2, "0");
        const gHex = g.toString(16).padStart(2, "0");
        const bHex = b.toString(16).padStart(2, "0");
        if (a < 1) {
            const aHex = Math.round(a * 255)
                .toString(16)
                .padStart(2, "0");
            return `#${rHex}${gHex}${bHex}${aHex}`;
        }
        return `#${rHex}${gHex}${bHex}`;
    }
    hex2Hsla(hex) {
        const { r, g, b, a } = this.hex2Rgba(hex);
        return this.rgba2Hsla(r, g, b, a);
    }
    hslaToHex(h, s, l, a = 1) {
        const { r, g, b } = this.hsla2Rgba(h, s, l, a);
        return this.rgba2Hex(r, g, b, a);
    }
}
const green = new Color("lightGreyGreen", 138, 161, 156, 1);
console.log(green.hex.str, green.hsl.str, green.hsla.str, green.rgb.str, green.rgba.str);
