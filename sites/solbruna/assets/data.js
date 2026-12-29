const HOTEL={tel:'+39 0500 000 121',telh:'+390500000121',mail:'info@hotel-solbruna.example',cin:'IT000000A1XXXXXXXX'};
// [inizio MMGG, fine MMGG, pensione completa a persona]
const RATES=[[403,522,58],[523,612,63],[613,731,70],[801,823,83],[824,830,70],[831,919,58]];
const SINGLE=10,BABY=16,MINN=3; // supplemento singola, fino a 2 anni, notti minime
// id: [gruppo, larghezza, altezza, esempio?, it, de, en, fr]
const PH={
hall:['hotel',1344,416,0,'La hall con il bar','Die Lobby mit Bar','The lobby and bar','Le hall et le bar'],
giochi:['hotel',896,672,0,'I giochi in giardino','Der Spielplatz im Garten','The garden play area','Les jeux dans le jardin'],
sala:['tavola',1024,656,0,'La sala da pranzo','Der Speisesaal','The dining room','La salle à manger'],
solarium:['hotel',1344,544,0,'Il solarium in terrazza','Die Sonnenterrasse','The roof sun terrace','Le solarium en terrasse'],
arco:['hotel',896,704,0,"L'ingresso",'Der Eingang','The entrance',"L'entrée"],
bici:['hotel',896,672,0,'Le biciclette per gli ospiti','Fahrräder für Gäste','Bicycles for guests','Les vélos pour les clients'],
camera:['camere',1344,400,0,'Una camera matrimoniale','Ein Doppelzimmer','A double room','Une chambre double'],
mb_doppia:['camere',1664,1088,0,'Matrimoniale','Doppelzimmer','Double room','Chambre double'],
mb_famiglia:['camere',1664,1088,0,'Camera per la famiglia','Familienzimmer','Family room','Chambre familiale'],
mb_singola:['camere',1664,1088,0,'Camera singola','Einzelzimmer','Single room','Chambre simple'],
mb_balcone:['camere',1664,1088,0,'Il balcone verso sera','Der Balkon am Abend','The balcony towards evening','Le balcon en fin de journée'],
ma_bagno:['camere',1280,854,0,'Il bagno con doccia','Das Bad mit Dusche','The shower room','La salle de bains avec douche'],
mb_mattina:['tavola',1088,1360,0,'Colazione','Frühstück','Breakfast','Petit-déjeuner'],
mb_cena:['tavola',1088,1360,0,'Cena di pesce','Fisch am Abend','Fish for dinner','Dîner de poisson'],
mb_spiaggia:['mare',1088,1360,0,'In spiaggia','Am Strand','On the beach','À la plage'],
mb_bici:['mare',1088,1360,0,'In bicicletta tra i pini','Mit dem Rad durch die Pinien','Cycling through the pines','À vélo sous les pins'],
mc_walk:['mare',1792,1536,0,'La spiaggia dall’alto','Der Strand von oben','The beach from above','La plage vue du ciel']};
const ROOMS=[
{id:'matrimoniale',ph:['mb_doppia','camera','mb_balcone','ma_bagno'],n:['Matrimoniale','Doppelzimmer','Double room','Chambre double'],
 d:['Per due persone, con balcone.','Für zwei Personen, mit Balkon.','For two people, with a balcony.','Pour deux personnes, avec balcon.']},
{id:'famiglia',ph:['mb_famiglia','mb_balcone','ma_bagno'],n:['Famiglia','Familienzimmer','Family room','Chambre familiale'],
 d:['Da tre persone in su. Fino a 5 anni i bambini in camera con i genitori pagano ridotto.','Ab drei Personen. Kinder bis 5 Jahre im Zimmer der Eltern zahlen weniger.','For three people or more. Children up to 5 sharing with their parents pay less.','À partir de trois personnes. Les enfants jusqu’à 5 ans dans la chambre des parents paient moins.']},
{id:'singola',ph:['mb_singola','ma_bagno','mb_balcone'],n:['Singola','Einzelzimmer','Single room','Chambre simple'],
 d:['Per chi viaggia da solo.','Für Alleinreisende.','For solo travellers.','Pour les voyageurs seuls.']}];
