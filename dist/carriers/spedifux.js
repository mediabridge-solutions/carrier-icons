"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.spedifux = void 0;
// SpediFux (a Liechtensteinische Post AG brand) books pallets and freight and hands them to partner
// carriers such as Planzer. Shippers only get SpediFux's own encrypted tracking id (base64 JSON
// {"iv","content","authTag"}); the barcode on the label is not trackable on the partner's public
// pages, so the SpediFux page is the recipient's tracking link.
exports.spedifux = {
    code: 'spedifux',
    name: 'SpediFux',
    label: 'SpediFux',
    category: 'freight',
    country: 'LI',
    aliases: ['spedi_fux', 'spedifux_li', 'spedifux_ch'],
    colors: {
        bg: '#ffc400',
        fg: '#2d3748',
        border: '#e0ab00',
    },
    tracking: {
        urlTemplate: 'https://ship.spedifux.li/public/tracking/{trackingNumber}',
        statusApiTemplate: 'https://api.spedifux.ch/public/tracking/{trackingNumber}',
        // Upper-cased base64 of '{"iv":"' — the encrypted tracking id SpediFux issues per shipment.
        numberPatterns: ['^EYJPDII6I[A-Z0-9+/]{40,}={0,2}$'],
    },
    inlineSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 24\" width=\"100\" height=\"24\"><rect width=\"100\" height=\"24\" rx=\"3\" fill=\"#ffc400\"/><text x=\"50\" y=\"16\" fill=\"#2d3748\" font-family=\"-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif\" font-weight=\"700\" font-size=\"11\" text-anchor=\"middle\" letter-spacing=\"0.3\">SpediFux</text></svg>",
};
//# sourceMappingURL=spedifux.js.map