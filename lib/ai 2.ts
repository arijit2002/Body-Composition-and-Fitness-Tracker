import OpenAI from 'openai';
import { z } from 'zod';
const output = z.object({ title:z.string(), summary:z.string(), sections:z.array(z.object({title:z.string(),content:z.string()})) });
const prompts:Record<string,string> = {
 analysis:'Interpret confirmed body composition measurements. Discuss overall composition, muscle and fat relationships, segmental distribution, health indicators, realistic weight goals, strengths and next steps. Compare against report reference ranges only when provided.',
 diet:'Create a practical Indian-friendly daily meal plan with calories, protein, carbohydrates and fat, portions, hydration, affordable substitutions and grocery list. Respect allergies and dietary preferences. Give estimates only and avoid aggressive goals.',
 workout:'Create a weekly workout plan tailored to experience, equipment, location and limitations. For each exercise provide sets, reps, rest, instructions and common mistakes. Include recovery days.',
 progress:'Summarize changes between confirmed reports and suggest realistic next steps.',
 chat:'Answer the user question using the supplied saved data and conversation. Be clear about missing information.'
};
export async function generate(type:string, data:unknown) {
 if(!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not configured');
 const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
 const response=await client.chat.completions.create({model:process.env.OPENAI_MODEL||'gpt-4o',response_format:{type:'json_object'},messages:[{role:'system',content:`You are a careful fitness coach, not a medical professional. Never diagnose, invent measurements, or prescribe medication. Distinguish measured data from estimates. Recommend professional advice when appropriate. ${prompts[type]}. Return JSON only: {"title":string,"summary":string,"sections":[{"title":string,"content":string}]}.`},{role:'user',content:JSON.stringify(data)}]});
 return output.parse(JSON.parse(response.choices[0]?.message.content || '{}'));
}
export async function extractImage(buffer:Buffer,mime:string) {
 if(!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not configured');
 const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
 const response=await client.chat.completions.create({model:process.env.OPENAI_MODEL||'gpt-4o',response_format:{type:'json_object'},messages:[{role:'system',content:'Extract only values clearly visible in this body composition report. Return JSON object with keys height, age, gender, testDate, totalBodyWater, protein, mineral, bodyFatMass, weight, skeletalMuscleMass, bmi, percentBodyFat, leanLeftArm, leanRightArm, leanTrunk, leanLeftLeg, leanRightLeg, fatLeftArm, fatRightArm, fatTrunk, fatLeftLeg, fatRightLeg, inBodyScore, targetWeight, waistHipRatio, visceralFatLevel, fatFreeMass, basalMetabolicRate, obesityDegree, smi. Use numbers where applicable and null for missing or uncertain values. Do not infer or invent values.'},{role:'user',content:[{type:'text',text:'Extract the measurements.'},{type:'image_url',image_url:{url:`data:${mime};base64,${buffer.toString('base64')}`}}]}]});
 const result=JSON.parse(response.choices[0]?.message.content||'{}'); return z.record(z.union([z.string(),z.number(),z.null()])).parse(result);
}
