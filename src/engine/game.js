import {canadian} from '../content/canada/culture.js';
import {ingredients} from '../content/canada/ingredients.js';
export const fields=['kcal','kj','protein','carbs','fat','sugar','saturated','fibre','salt'];
export function totals(meal){return meal.reduce((a,{id,g})=>{const f=ingredients.find(x=>x.id===id);if(!f||!Number.isFinite(g)||g<0)throw Error('Invalid portion');for(const k of fields)a[k]+=f[k]*g/100;return a},Object.fromEntries(fields.map(k=>[k,0])))}
export const missions=[{name:'Alex',icon:'👨‍💻',dialogue:'I work at a desk today. Can you make me a balanced lunch before my film night?',kcal:[600,800],protein:[25,Infinity],carbs:[60,100],fat:[15,35]},{name:'Sam',icon:'👷',dialogue:'I work on a building site and play football tonight. I need plenty of energy!',kcal:[850,1100],protein:[40,Infinity],carbs:[95,145],fat:[20,45]}];
export const recipes=[...canadian.map(r=>[r.name,r.ids,r.method]),['Salmon rice bowl',['salmon','rice'],'heat'],['Vegan chickpea wrap',['beans','wrap','lettuce'],'mix'],['Vegetable omelette',['egg','tomato'],'heat'],['Steak plate',['beef','potato'],'grill'],['Avocado maki-inspired bowl',['avocado','rice','cucumber'],'mix'],['Broodje gezond-inspired sandwich',['bread','cheese','lettuce'],'mix'],['Chicken kebab-inspired wrap',['chicken','wrap','tomato'],'grill'],['Turkish-style chickpea rice bowl',['beans','rice','tomato','oil'],'heat']];
export function discover(meal,method){return recipes.filter(([,ids,m])=>m===method&&ids.every(id=>meal.some(x=>x.id===id&&x.g>=5))).map(x=>x[0])}
export function score(meal,mission){const t=totals(meal);return [['kcal',20],['protein',20],['carbs',15],['fat',15]].map(([k,p])=>({key:k,points:t[k]>=mission[k][0]&&t[k]<=mission[k][1]?p:0,max:p,value:t[k],target:mission[k]}))}
export function fresh(){return {xp:0,recipes:[],completed:[],answers:[],reports:[],difficulty:'Basis'}}
export function load(storage){try{return {...fresh(),...JSON.parse(storage.getItem('lunch-v1')||'{}')}}catch{return fresh()}}
export function save(storage,state){storage.setItem('lunch-v1',JSON.stringify(state))}
