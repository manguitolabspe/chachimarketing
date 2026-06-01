import React from 'react';
import { SlideContent } from '../types';
import { Trophy, Smartphone, PartyPopper, MapPin, Video, Image as ImageIcon, Calendar, Phone, ArrowRight } from 'lucide-react';

interface Props {
  slide: SlideContent;
}

const iconMap: Record<string, React.ReactNode> = {
  trophy: <Trophy className="w-6 h-6 text-lime-600" />,
  smartphone: <Smartphone className="w-6 h-6 text-lime-600" />,
  'party-popper': <PartyPopper className="w-6 h-6 text-lime-600" />,
  'map-pin': <MapPin className="w-6 h-6 text-lime-600" />,
};

export default function SlideRenderer({ slide }: Props) {
  switch (slide.type) {
    case 'title':
      return (
        <div className="flex flex-col h-full justify-center space-y-10">
          <div className="border-b border-gray-200 pb-6">
            <span className="text-lime-600 font-bold tracking-widest text-xs uppercase mb-3 block">Presentación Estratégica</span>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight uppercase tracking-tighter italic font-serif">
              {slide.title.replace('PRESENTACIÓN ESTRATÉGICA: ', '').split(' ').map((word, i) => word === 'CHACHI' ? <span key={i} className="text-lime-600">CHACHI</span> : word + ' ')}
            </h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-4 border-l-2 border-lime-500">
              <h2 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Agencia</h2>
              <p className="text-sm font-bold text-gray-900 uppercase">{slide.data.agency}</p>
            </div>
            <div className="bg-gray-50 p-4 border-l-2 border-lime-500">
              <h2 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Cliente</h2>
              <p className="text-sm font-bold text-gray-900 uppercase">{slide.data.client}</p>
            </div>
            <div className="bg-gray-50 p-4 border-l-2 border-lime-500">
              <h2 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Periodo</h2>
              <p className="text-sm font-bold text-lime-600 uppercase">{slide.data.period}</p>
            </div>
          </div>
          
          <div className="bg-lime-400 text-gray-900 p-4 font-black italic text-xl md:text-2xl skew-x-[-10deg] inline-flex self-start items-center gap-3">
             <Video className="w-6 h-6" />
             <ImageIcon className="w-6 h-6" />
            {slide.data.formats}
          </div>
        </div>
      );

    case 'vision':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-6 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">01. Contexto Estratégico</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="grid grid-cols-12 gap-6 flex-grow min-h-0">
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="bg-gray-50 p-5 md:p-6 border-l-2 border-lime-500 flex-grow relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-[10px] font-bold text-lime-600 uppercase tracking-widest mb-3 font-mono">El Desafío</h3>
                  <p className="text-sm xl:text-base leading-relaxed text-gray-600 italic">"{slide.data.description}"</p>
                </div>
                <div className="absolute right-0 bottom-0 text-[120px] font-serif font-black text-gray-900/5 opacity-50 pointer-events-none -mr-10 -mb-10">""</div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-min">
              {slide.data.solutions.map((sol: any, idx: number) => (
                <div key={idx} className={`bg-gray-50/80 p-4 border border-gray-200 flex gap-4 items-start ${idx === 2 ? 'md:col-span-2' : ''}`}>
                  <div className="text-lime-600 font-mono font-bold text-2xl leading-none w-8 shrink-0 opacity-50 border-r border-gray-200 pr-3">{String(idx + 1).padStart(2, '0')}</div>
                  <div>
                    <h3 className="text-xs font-bold text-lime-600 uppercase tracking-widest mb-1">{sol.title}</h3>
                    <p className="text-[11px] md:text-xs text-gray-500 leading-relaxed">{sol.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'pillars':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-6 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">02. Pilares de Comunicación</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-grow min-h-0">
            {slide.data.pillars.map((pillar: any, idx: number) => {
              const parts = pillar.title.split('(');
              const name = parts[0].trim();
              const percent = parts[1] ? parts[1].replace(')', '') : '25%';
              return (
                <div key={idx} className="bg-gray-50 p-5 border border-gray-200 flex flex-col justify-between group hover:border-lime-500/60 transition-colors">
                  <div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-4">
                      <div className="bg-white p-2 border border-gray-200 rounded">
                        {iconMap[pillar.icon]}
                      </div>
                      <span className="text-2xl font-mono text-lime-600 font-bold opacity-30 group-hover:opacity-100 transition-opacity">{percent}</span>
                    </div>
                    <h3 className="text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-3 leading-tight">{name}</h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed">{pillar.description}</p>
                  </div>
                  <div className="mt-6">
                    <div className="w-full bg-gray-100 h-1.5 overflow-hidden rounded-full">
                      <div className="bg-lime-400 h-full" style={{width: percent}}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'calendar':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-6 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">03. Master Plan</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="border border-gray-200 bg-gray-50/50 overflow-hidden flex flex-col flex-grow min-h-0">
            <div className="bg-gray-100 p-3 flex justify-between items-center">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-600">Cronograma Ejecutivo</h3>
              <span className="text-[10px] bg-white text-lime-600 px-2 py-0.5 rounded font-mono border border-lime-500/40">DRAFT</span>
            </div>
            <div className="overflow-y-auto w-full no-scrollbar flex-grow">
              <table className="w-full text-left text-[11px] md:text-xs text-gray-600">
                <thead className="sticky top-0 bg-white/90 backdrop-blur-sm z-10 shadow-sm border-b border-gray-200 text-gray-400 uppercase font-mono">
                  <tr>
                    <th className="p-3 md:p-4 font-bold border-r border-gray-100 w-32">Semana / Fecha</th>
                    <th className="p-3 md:p-4 font-bold border-r border-gray-100">Formato / Entregable</th>
                    <th className="p-3 md:p-4 font-bold">Temática / Pilar Principal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {slide.data.weeks.map((week: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-3 md:p-4 border-r border-gray-100">
                        <span className="block font-bold text-lime-600 text-xs md:text-sm">{week.week}</span>
                        <span className="block text-[10px] text-gray-400 mt-1 font-mono">{week.date}</span>
                      </td>
                      <td className="p-3 md:p-4 border-r border-gray-100">
                        <span className="font-bold text-gray-900 bg-white px-2 py-1 border border-gray-200 rounded inline-block">{week.format}</span>
                      </td>
                      <td className="p-3 md:p-4 leading-relaxed">
                        {week.theme}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );

    case 'reels':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-6 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">04. Script Spotlight</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 flex-grow min-h-0 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-b border-gray-200 h-full">
            {slide.data.reels.map((reel: any, idx: number) => (
              <div key={idx} className="p-0 md:p-6 first:pt-0 pt-6 last:pb-0 md:last:pb-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xs md:text-sm font-bold text-lime-600 uppercase tracking-wide">{reel.title}</h3>
                  <span className="text-[10px] bg-white text-gray-500 border border-gray-200 px-2 py-1 font-mono shrink-0 ml-2">{reel.date}</span>
                </div>
                
                <div className="space-y-4 flex-grow overflow-y-auto no-scrollbar pr-2 md:pr-0">
                  <div className="bg-gray-50 p-3 md:p-4 border border-gray-200">
                    <span className="text-[9px] text-lime-600 uppercase font-mono tracking-widest block mb-2 border-b border-gray-200 pb-1">Visual / Acción</span>
                    <p className="text-[11px] md:text-xs text-gray-600 leading-relaxed italic">"{reel.visual}"</p>
                  </div>
                  
                  {reel.text && (
                    <div className="bg-gray-50 p-3 md:p-4 border border-gray-200">
                      <span className="text-[9px] text-lime-600 uppercase font-mono tracking-widest block mb-2 border-b border-gray-200 pb-1">Texto en Pantalla</span>
                      <p className="text-[11px] md:text-xs text-gray-900 font-medium">"{reel.text.replace(/"/g, '')}"</p>
                    </div>
                  )}
                  
                  <div className="bg-white p-4 border border-lime-500/30 text-gray-600">
                     <span className="text-[9px] text-lime-600 uppercase font-mono tracking-widest block mb-2 font-bold select-none">/// Locución / VO</span>
                     <p className="text-[11px] md:text-xs leading-relaxed font-medium">
                        <span className="text-lime-600 opacity-50 mr-1">"</span>
                        {reel.script.replace(/"/g, '')}
                        <span className="text-lime-600 opacity-50 ml-1">"</span>
                     </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'flyers':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-6 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">05. Piezas Gráficas</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow min-h-0">
            {slide.data.flyers.map((flyer: any, idx: number) => (
              <div key={idx} className="bg-gray-50/80 p-6 flex flex-col h-full min-h-[300px] border border-gray-200 hover:border-lime-500/40 transition-colors">
                <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">{flyer.title}</h3>
                  <span className="text-[10px] bg-lime-500/10 text-lime-600 px-2 py-1 font-mono border border-lime-500/30">{flyer.date}</span>
                </div>
                
                <div className="flex-grow flex flex-col gap-4">
                  <div className="flex gap-4">
                    <span className="text-[10px] text-gray-400 uppercase font-mono w-20 shrink-0">Diseño</span>
                    <p className="text-[11px] md:text-xs text-gray-600 flex-grow">{flyer.design}</p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <span className="text-[10px] text-gray-400 uppercase font-mono w-20 shrink-0">Copy</span>
                    <p className="text-[11px] md:text-xs text-lime-600 italic bg-white p-3 border-l-4 border-lime-500 w-full font-medium">{flyer.copy}</p>
                  </div>
                  <div className="flex gap-4 border-t border-gray-200 pt-4 mt-auto">
                    <span className="text-[10px] text-gray-400 uppercase font-mono w-20 shrink-0">Elementos</span>
                    <div className="text-[11px] whitespace-pre-wrap md:text-xs  flex-grow leading-relaxed flex flex-wrap gap-2">
                       {flyer.elements.split(',').map((el: string, i: number) => (
                          <span key={i} className="bg-gray-100 px-2 py-0.5 rounded-sm text-gray-600 font-mono text-[9px]">{el.trim().replace('.', '')}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'contact':
      return (
        <div className="flex flex-col h-full">
          <header className="flex justify-between items-end mb-12 pb-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-col">
              <span className="text-lime-600 font-bold tracking-widest text-[10px] uppercase font-mono">06. Next Steps</span>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic font-serif">{slide.title}</h2>
            </div>
          </header>

          <div className="flex flex-col items-center justify-center flex-grow w-full max-w-3xl mx-auto pb-12">
             <div className="w-full bg-gray-50 border border-gray-200 p-8 md:p-12 text-center flex flex-col items-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(163,230,53,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]" />
                
                <h3 className="text-xl md:text-2xl font-black text-gray-900 italic tracking-widest mb-4 z-10 uppercase">
                  {slide.data.message}
                </h3>
                <p className="text-xs md:text-sm text-gray-500 max-w-lg mx-auto z-10 leading-relaxed mb-10">
                  {slide.data.submessage}
                </p>

                <div className="bg-lime-400 p-6 md:p-8 skew-x-[-10deg] shadow-[8px_8px_0px_#facc15,-8px_-8px_0px_#fef08a] z-10 w-full md:w-auto">
                   <div className="skew-x-[10deg] flex flex-col md:flex-row items-center gap-6 md:gap-12 text-gray-900">
                      <div>
                        <span className="block text-[10px] font-bold tracking-widest uppercase mb-1 opacity-80">Consultas Comerciales</span>
                        <span className="block text-3xl md:text-5xl font-black font-mono tracking-tighter">{slide.data.phone}</span>
                      </div>
                      <Phone className="w-10 h-10 md:w-12 md:h-12 opacity-90 hidden md:block" />
                   </div>
                </div>
             </div>

             <div className="mt-8 md:mt-12 w-full text-center">
                <p className="text-[11px] md:text-xs font-mono text-gray-500 bg-white p-4 border border-gray-200 inline-block text-left w-full max-w-2xl">
                   <span className="text-lime-600 mr-2 font-bold">&gt; Pregunta Clave:</span>
                   {slide.data.callToAction}
                   <span className="w-2 h-4 bg-lime-400 inline-block ml-2 align-middle animate-pulse"></span>
                </p>
             </div>
          </div>
        </div>
      );

    default:
      return <div>Contenido no encontrado</div>;
  }
}
