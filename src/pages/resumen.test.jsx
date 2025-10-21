import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';

import ResumenEst from './resumen';

describe('informacion componenr', () =>{
    it('', () => {
        const mockCharacters = [
            {
                title: "Resumen",
                description: "Resumen estudiante",
                modelUrl: "https://github-trending-api.de.a9sapp.eu/repositories"
            }
        ]
        const html = renderToString(<ResumenEst estudiante={mockCharacters} />)
        expect(html).toContain('Resumen')
        expect(html).toContain('Resumen estudiante')
        expect(html).toContain('https://github-trending-api.de.a9sapp.eu/repositories')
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