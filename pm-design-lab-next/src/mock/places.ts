// Danish towns with their (rounded) position, for searching a location that no job is in. Prototype only: the real
// product looks places up in an address service.
import type { Place } from '@/designs/jobs/jobs/types'

export const danishPlaces: Place[] = [
  { name: 'København', aliases: ['Copenhagen'], position: [55.676, 12.568] }, { name: 'Frederiksberg', position: [55.678, 12.532] },
  { name: 'Aarhus', position: [56.163, 10.204] }, { name: 'Odense', position: [55.404, 10.402] }, { name: 'Aalborg', position: [57.048, 9.919] },
  { name: 'Esbjerg', position: [55.476, 8.459] }, { name: 'Randers', position: [56.461, 10.036] }, { name: 'Kolding', position: [55.49, 9.472] },
  { name: 'Horsens', position: [55.861, 9.85] }, { name: 'Vejle', position: [55.709, 9.536] }, { name: 'Roskilde', position: [55.642, 12.08] },
  { name: 'Herning', position: [56.139, 8.974] }, { name: 'Silkeborg', position: [56.17, 9.545] }, { name: 'Hørsholm', position: [55.881, 12.501] },
  { name: 'Helsingør', aliases: ['Elsinore'], position: [56.036, 12.613] }, { name: 'Næstved', position: [55.23, 11.761] },
  { name: 'Viborg', position: [56.453, 9.402] }, { name: 'Fredericia', position: [55.566, 9.753] }, { name: 'Køge', position: [55.458, 12.182] },
  { name: 'Holstebro', position: [56.36, 8.616] }, { name: 'Taastrup', position: [55.652, 12.292] }, { name: 'Slagelse', position: [55.403, 11.354] },
  { name: 'Hillerød', position: [55.927, 12.301] }, { name: 'Holbæk', position: [55.717, 11.714] }, { name: 'Sønderborg', position: [54.909, 9.792] },
  { name: 'Svendborg', position: [55.06, 10.607] }, { name: 'Hjørring', position: [57.464, 9.982] }, { name: 'Frederikshavn', position: [57.441, 10.537] },
  { name: 'Haderslev', position: [55.254, 9.49] }, { name: 'Ringsted', position: [55.443, 11.79] }, { name: 'Skive', position: [56.567, 9.027] },
  { name: 'Ølstykke', position: [55.796, 12.159] }, { name: 'Birkerød', position: [55.848, 12.428] }, { name: 'Farum', position: [55.809, 12.36] },
  { name: 'Aabenraa', position: [55.044, 9.418] }, { name: 'Nykøbing Falster', position: [54.769, 11.874] }, { name: 'Kalundborg', position: [55.68, 11.09] },
  { name: 'Nyborg', position: [55.313, 10.789] }, { name: 'Skanderborg', position: [56.034, 9.932] }, { name: 'Korsør', position: [55.33, 11.139] },
  { name: 'Frederikssund', position: [55.84, 12.069] }, { name: 'Solrød Strand', position: [55.533, 12.222] }, { name: 'Lillerød', position: [55.875, 12.346] },
  { name: 'Middelfart', position: [55.506, 9.731] }, { name: 'Ikast', position: [56.139, 9.157] }, { name: 'Grenaa', position: [56.415, 10.878] },
  { name: 'Varde', position: [55.621, 8.481] }, { name: 'Rønne', position: [55.101, 14.707] }, { name: 'Thisted', position: [56.955, 8.694] },
  { name: 'Brønderslev', position: [57.27, 9.941] }, { name: 'Hobro', position: [56.643, 9.79] }, { name: 'Faaborg', position: [55.095, 10.242] },
  { name: 'Hedehusene', position: [55.649, 12.196] }, { name: 'Odder', position: [55.973, 10.153] }, { name: 'Vejen', position: [55.481, 9.138] },
  { name: 'Struer', position: [56.492, 8.584] }, { name: 'Lemvig', position: [56.549, 8.31] }, { name: 'Ringkøbing', position: [56.09, 8.244] },
  { name: 'Skjern', position: [55.95, 8.493] }, { name: 'Billund', position: [55.731, 9.115] }, { name: 'Grindsted', position: [55.757, 8.927] },
  { name: 'Ribe', position: [55.328, 8.762] }, { name: 'Tønder', position: [54.933, 8.863] }, { name: 'Maribo', position: [54.776, 11.5] },
  { name: 'Nakskov', position: [54.83, 11.135] }, { name: 'Vordingborg', position: [55.008, 11.911] }, { name: 'Sorø', position: [55.432, 11.556] },
  { name: 'Ry', position: [56.09, 9.765] }, { name: 'Ebeltoft', position: [56.194, 10.682] }, { name: 'Skagen', position: [57.721, 10.583] },
  { name: 'Virum', position: [55.796, 12.473] }, { name: 'Kongens Lyngby', aliases: ['Lyngby'], position: [55.77, 12.504] },
  { name: 'Hvidovre', position: [55.657, 12.474] }, { name: 'Brøndby', position: [55.648, 12.418] }, { name: 'Ballerup', position: [55.732, 12.363] },
  { name: 'Glostrup', position: [55.666, 12.404] }, { name: 'Kastrup', position: [55.635, 12.65] }, { name: 'Greve', position: [55.583, 12.3] },
  { name: 'Lynge', position: [55.84, 12.277] }, { name: 'Kirke Såby', position: [55.651, 11.876] }, { name: 'Hurup', position: [56.75, 8.42] }, { name: 'Ulfborg', position: [56.268, 8.322] },
]
