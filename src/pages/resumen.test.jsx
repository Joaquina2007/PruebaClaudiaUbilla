import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';

import ResumenEst from './resumen';

describe('resumen component', () => {
    it('debe renderizar el resumen del estudiante correctamente', () => {
        const html = renderToString(<ResumenEst />)
        expect(html).toContain('Habilidades')
        expect(html).toContain('Fortalezas')
        expect(html).toContain('Especialización')
    })
})

/*import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import Characters from './characters';

describe('Characters component', () => {

    it('debe mostrar el mensaje cuando no hay personajes', () => {
        const html = renderToString(<Characters brainrot={[]} />)
        expect(html).toContain('No characters available')
    })

    it('debe mostrar el mensaje cuando brainrot es undefined', () => {
        const html = renderToString(<Characters />)
        expect(html).toContain('No characters available')
    })

    it('debe renderizar los personajes correctamente', () => {
        const mockCharacters = [
            {
                title: "Tralalero Tralala",
                description: "Porco dio porco alá",
                modelUrl: "https://sketchfab.com/models/1bee81e5cfda4b4c9633541256fd534d/embed"
            }
        ]
        const html = renderToString(<Characters brainrot={mockCharacters} />)
        expect(html).toContain('Tralalero Tralala')
        expect(html).toContain('Porco dio porco alá')
        expect(html).toContain('https://sketchfab.com/models/1bee81e5cfda4b4c9633541256fd534d/embed')
    })

})*/