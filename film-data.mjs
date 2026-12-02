// Static answer cards and the reward movie share exactly these scenes/actors.
export const FILM_FRAMES={
 film_dog_find:{film:'dog',time:.2,viewBox:'30 54 145 100',text:'Der Hund findet einen Hut.'},
 film_dog_carry:{film:'dog',time:.54,viewBox:'75 18 165 139',text:'Der Hund trägt den Hut zum Baum.'},
 film_dog_sleep:{film:'dog',time:1,viewBox:'116 82 116 78',text:'Der Hund schläft mit dem Hut.'},
 film_frog_ball:{film:'frog',time:.215,viewBox:'36 25 86 118',text:'Der Frosch hüpft auf den Ball.'},
 film_frog_roll:{film:'frog',time:.585,viewBox:'76 37 107 109',text:'Der Ball rollt los.'},
 film_frog_grass:{film:'frog',time:1,viewBox:'143 89 80 66',text:'Der Frosch landet im Gras.'},
 film_cat_jump:{film:'cat',time:.218,viewBox:'87 27 144 121',text:'Die Katze springt in die Kiste.'},
 film_cat_tip:{film:'cat',time:.53,viewBox:'70 37 145 111',text:'Die Kiste kippt um.'},
 film_cat_peek:{film:'cat',time:1,viewBox:'55 43 90 107',text:'Die Katze schaut heraus.'},
 film_bird_twigs:{film:'bird',time:.245,viewBox:'56 61 133 94',text:'Vogel mit Zweigen'},
 film_bird_nest:{film:'bird',time:.6,viewBox:'113 34 113 120',text:'Vogel am leeren Nest'},
 film_bird_egg:{film:'bird',time:1,viewBox:'130 78 90 70',text:'Ei im Nest'},
 film_mouse_key:{film:'mouse',time:.246,viewBox:'62 72 77 79',text:'Maus beim Schlüssel'},
 film_mouse_door:{film:'mouse',time:.51,viewBox:'102 33 120 114',text:'Maus öffnet die Tür'},
 film_mouse_cheese:{film:'mouse',time:1,viewBox:'134 37 88 110',text:'Käse hinter der offenen Tür'},
 film_hedgehog_worm:{film:'hedgehog',time:.21,viewBox:'20 70 123 80',text:'Igel vor einem Wurm'},
 film_hedgehog_leaf:{film:'hedgehog',time:.487,viewBox:'111 74 109 77',text:'Wurm kriecht unter ein Blatt'},
 film_hedgehog_sniff:{film:'hedgehog',time:1,viewBox:'61 65 155 85',text:'Igel schnuppert am Blatt'},
 film_girl_hat:{film:'girl',time:.25,viewBox:'37 7 105 145',text:'Mädchen mit Mütze auf dem Kopf'},
 film_girl_wind:{film:'girl',time:.515,viewBox:'66 2 157 93',text:'Mütze fliegt durch den Wind'},
 film_girl_puddle:{film:'girl',time:1,viewBox:'137 78 100 80',text:'Mütze in der Pfütze'},
};

// Keep the old frame IDs in saves. Only these two stories opt into their movie
// stills. The same source cards in other exercises keep their original art.
const MEAL_CARDS={
 breakfast:['daily_35_kind_isst_brot','daily_35_kind_trinkt_wasser','daily_35_kind_liest_buch'],
 snack:['daily_35_kind_liest_buch','daily_35_kind_trinkt_wasser','daily_35_kind_isst_brot'],
};
for(const [film,cards] of Object.entries(MEAL_CARDS)){
 for(const [index,card] of cards.entries()){
  FILM_FRAMES[film+'_'+card]={film,time:(index+.59)/3,viewBox:'71 15 98 105'};
 }
}
export function storyPicture(item,frame){
 const filmFrame=item.film+'_'+frame;
 return Object.hasOwn(FILM_FRAMES,filmFrame)?filmFrame:frame;
}
