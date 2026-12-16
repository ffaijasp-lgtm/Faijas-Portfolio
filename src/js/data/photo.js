/**
 * AI image gallery (home page "AI Gallery" dome).
 *
 * Uses Cloudinary delivery URLs from cloud `drluy0mqi`:
 * - `src`: compressed low-res thumbnail (`f_auto,q_35,w_320,c_limit`) for fast 3D globe rendering
 * - `fullSrc`: full-resolution asset loaded on click when a frame is enlarged
 * - `alt`: descriptive alt text for accessibility and image SEO
 */
const CLOUD_BASE = 'https://res.cloudinary.com/drluy0mqi';
const THUMB_TRANSFORM = 'f_auto,q_35,w_320,c_limit';
const VIDEO_THUMB_TRANSFORM = 'so_auto,f_auto,q_35,w_320,c_limit';
const VIDEO_FULL_TRANSFORM = 'so_auto,f_auto,q_auto:best';

function cloudinaryImage(path, alt) {
  return {
    src: `${CLOUD_BASE}/image/upload/${THUMB_TRANSFORM}/${path}`,
    fullSrc: `${CLOUD_BASE}/image/upload/${path}`,
    alt,
  };
}

function cloudinaryVideoPoster(path, alt) {
  const jpgPath = path.replace(/\.mp4$/i, '.jpg');
  return {
    src: `${CLOUD_BASE}/video/upload/${VIDEO_THUMB_TRANSFORM}/${jpgPath}`,
    fullSrc: `${CLOUD_BASE}/video/upload/${VIDEO_FULL_TRANSFORM}/${jpgPath}`,
    alt,
  };
}

export const photos = [
  cloudinaryImage('v1797400330/vsbjdvbhjhsbdvjhsbdhv.jpg.jpg', 'AI-generated visual artwork 01 — Faijas P'),
  cloudinaryImage('v1797400329/ChatGPT_Image_Jun_7_2026_02_40_15_PM.png', 'AI-generated vertical visual 02 — Faijas P'),
  cloudinaryImage('v1797400328/ChatGPT_Image_Jun_12_2026_10_38_04_AM.png', 'AI-generated wide campaign frame 03 — Faijas P'),
  cloudinaryImage('v1797400328/Ultra-realistic_Indian_male_student_with_202606121202.jpg', 'Ultra-realistic Indian male student portrait — AI creative by Faijas P'),
  cloudinaryImage('v1797400240/Gemini_Generated_Image_ntuhjantuhjantuh.png', 'AI-generated editorial vertical concept — Faijas P'),
  cloudinaryImage('v1797400239/ChatGPTImageMay13202604_43_22PM.jpg.jpg', 'AI-generated commercial visual May 2026 I — Faijas P'),
  cloudinaryImage('v1797400239/ChatGPTImageMay13202605_00_22PM.jpg.jpg', 'AI-generated commercial visual May 2026 II — Faijas P'),
  cloudinaryImage('v1797400238/ChatGPTImageMay13202605_24_53PM.jpg.jpg', 'AI-generated commercial visual May 2026 III — Faijas P'),
  cloudinaryImage('v1797400237/Ultra_realistic_cinematic_close-up_shot_202605201532.jpg', 'Ultra-realistic cinematic close-up frame — Faijas P'),
  cloudinaryImage('v1797400236/Ultra_realistic_cinematic_convenience_store_202605201149.jpg', 'Ultra-realistic cinematic convenience store scene — Faijas P'),
  cloudinaryImage('v1797400236/REMOVE_THE_STREET_LIGHT_2K_202605211644.jpg', 'AI retouched night street scene — Faijas P'),
  cloudinaryImage('v1797400134/Woman_walking_in_market_street_202607181132.jpg', 'Woman walking in market street — AI lifestyle creative by Faijas P'),
  cloudinaryImage('v1797400134/ChatGPT_Image_Jul_18_2026_12_29_20_PM.png', 'AI-generated vertical lifestyle frame Jul 2026 — Faijas P'),
  cloudinaryImage('v1797400134/Woman_touching_woven_bag_2K_202607181315.jpg', 'Woman touching woven bag — AI fashion product visual by Faijas P'),
  cloudinaryImage('v1797400133/Woman_in_rickshaw_street_2K_202607181521.jpg', 'Woman in rickshaw street scene — AI fashion visual by Faijas P'),
  cloudinaryImage('v1797400132/Woman_walking_barefoot_tiled_floor_202607201550.jpg', 'Woman walking barefoot on tiled floor — AI editorial frame by Faijas P'),
  cloudinaryImage('v1797400132/cd0e4427-b407-49c8-a3f5-ffad24503a87.jpg', 'AI-generated vertical campaign still 17 — Faijas P'),
  cloudinaryImage('v1797400131/13316926-09cb-4770-a2f9-619e9dd1164b.jpg', 'AI-generated vertical campaign still 18 — Faijas P'),
  cloudinaryImage('v1797400130/Man_descending_stone_staircase_2K_202608081446.jpg', 'Man descending stone staircase — AI fashion creative by Faijas P'),
  cloudinaryImage('v1797400130/Recreate_rustic_luxury_shower_in__202608181140.jpg', 'Rustic luxury interior shower scene — AI architectural visual by Faijas P'),
  cloudinaryImage('v1797400129/Woman_plucking_flowers_in_garden_202608240939.jpg', 'Woman plucking flowers in garden — AI lifestyle visual by Faijas P'),
  cloudinaryImage('v1797400129/magnific_create-a-single-ultrareal_dtvTVCYXSL.png', 'Magnific ultra-real AI portrait study — Faijas P'),
  cloudinaryImage('v1797400128/Man_photographing_Onam_celebration_2K_202608241222.jpg', 'Man photographing Onam celebration — festive Kerala AI creative by Faijas P'),
  cloudinaryImage('v1797400128/Santa_adding_fruit_to_batter_2K_202609051026.jpg', 'Santa adding fruit to plum cake batter — festive bakery AI creative by Faijas P'),
  cloudinaryImage('v1797400127/Dry_fruits_falling_toward_camera_2K_202609051036.jpg', 'Dry fruits falling toward camera — commercial food AI creative by Faijas P'),
  cloudinaryImage('v1797400126/Macro_shot_of_plum_cake_2K_202609051250.jpg', 'Macro shot of plum cake — bakery product AI visual by Faijas P'),
  cloudinaryImage('v1797400126/ChatGPT_Image_Sep_9_2026_04_42_40_PM.png', 'AI-generated campaign visual Sep 2026 I — Faijas P'),
  cloudinaryImage('v1797400126/ChatGPT_Image_Sep_9_2026_03_55_42_PM.png', 'AI-generated campaign visual Sep 2026 II — Faijas P'),
  cloudinaryImage('v1797400126/ChatGPT_Image_Sep_9_2026_04_15_36_PM.png', 'AI-generated campaign visual Sep 2026 III — Faijas P'),
  cloudinaryImage('v1797400126/ChatGPT_Image_Sep_9_2026_04_03_21_PM.png', 'AI-generated campaign visual Sep 2026 IV — Faijas P'),
  cloudinaryImage('v1797400125/ChatGPT_Image_Sep_22_2026_02_52_51_PM.png', 'AI-generated campaign visual Sep 2026 V — Faijas P'),
  cloudinaryImage('v1797400125/ChatGPT_Image_Sep_9_2026_05_31_43_PM.png', 'AI-generated campaign visual Sep 2026 VI — Faijas P'),
  cloudinaryVideoPoster('v1797400124/WhatsApp_Video_2026-09-30_at_10.37.58_PM.mp4', 'AI commercial video still frame — Faijas P'),
  cloudinaryImage('v1797400124/Woman_using_massage_chair_2K_20260922151236.jpg', 'Woman using massage chair — wellness product AI creative by Faijas P'),
  cloudinaryImage('v1797400124/Woman_exercising_on_gym_machine_2K_20260922175952.jpg', 'Woman exercising on gym machine — fitness AI campaign visual by Faijas P'),
  cloudinaryImage('v1797400123/Woman_in_ice_bath_scene_2K_20260923101948.jpg', 'Woman in ice bath recovery scene — wellness AI campaign by Faijas P'),
  cloudinaryImage('v1797399068/Passenger_jet_waiting_on_runway_478e5ce8_2K.jpg', 'Passenger jet waiting on runway — travel AI visual by Faijas P'),
  cloudinaryImage('v1797399050/2.jpg', 'AI-generated vertical portrait study — Faijas P'),
  cloudinaryImage('v1797399006/Gemini_Generated_Image_ro8ezlro8ezlro8e_2.png', 'Gemini AI-generated vertical creative I — Faijas P'),
  cloudinaryImage('v1797398891/Gemini_Generated_Image_44ghvk44ghvk44gh_2.png', 'Gemini AI-generated vertical creative II — Faijas P'),
  cloudinaryImage('v1797398851/Beef_cheeseburger_on_wooden_table_d5f7654f_2K.jpg', 'Beef cheeseburger on wooden table — commercial food photography AI by Faijas P'),
  cloudinaryImage('v1797398851/Mango_juice_in_glass_ed19eb50_2K.jpg', 'Fresh mango juice in glass — beverage AI advert by Faijas P'),
  cloudinaryImage('v1797398852/Ice_cream_in_glass_bowl_ad11233e_2K.jpg', 'Ice cream in glass bowl — dessert commercial AI visual by Faijas P'),
  cloudinaryImage('v1797398851/Avocado_milkshake_product_advert__5f002847_2K.jpg', 'Avocado milkshake product advertisement — beverage AI visual by Faijas P'),
  cloudinaryImage('v1797398851/or.jpg', 'AI-generated commercial product visual — Faijas P'),
  cloudinaryImage('v1797398851/Blue_mojito_in_tall_glass_66683523_2K.jpg', 'Blue mojito in tall glass — beverage commercial AI creative by Faijas P'),
  cloudinaryImage('v1797398851/Chicken_burger_and_fries_d5702b22_2K.jpg', 'Crispy chicken burger and fries — QSR food AI creative by Faijas P'),
  cloudinaryImage('v1797398851/Zinger_wrap_on_wooden_board_070881d1_2K.jpg', 'Zinger wrap on wooden board — food campaign AI visual by Faijas P'),
  cloudinaryImage('v1797398851/Falooda_sundae_dessert_in_glass_1706c38b_2K.jpg', 'Falooda sundae dessert in glass — cafe promo AI visual by Faijas P'),
  cloudinaryImage('v1797398850/Strawberry_mojito_on_wooden_board_b5ae7dc6_2K.jpg', 'Strawberry mojito on wooden board — beverage promo AI visual by Faijas P'),
];
