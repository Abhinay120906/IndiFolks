import { HERITAGE_PHOTOS, type HeritagePhotograph } from "@/lib/heritagePhotography";

export type StatePhoto = {
  src: string;
  alt: string;
  credit: string;
  source: string;
  sourceType: "Wikimedia Commons" | "Unsplash";
};

const commonsPhoto = (
  filename: string,
  alt: string,
  credit: string,
): StatePhoto => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1100`,
  alt,
  credit,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename).replace(/%20/g, "_")}`,
  sourceType: "Wikimedia Commons",
});

const unsplashPhoto = (photo: HeritagePhotograph): StatePhoto => ({
  src: photo.src,
  alt: photo.alt,
  credit: photo.photographer,
  source: photo.source,
  sourceType: "Unsplash",
});

/**
 * Real documentary photographs representing a landmark, landscape or art
 * tradition associated with each location. Commons links point to the
 * individual file pages so the photographer and licence remain visible.
 * Stock photographs are illustrative and do not represent registered artists.
 */
export const STATE_PHOTOS: Record<string, StatePhoto> = {
  "Andhra Pradesh": commonsPhoto(
    "Kuchipudi Dance.jpg",
    "Kuchipudi dancer performing in traditional costume, Andhra Pradesh",
    "Tmamatha",
  ),
  "Arunachal Pradesh": commonsPhoto(
    "The Tawang Monastery.jpg",
    "Tawang Monastery in the Himalayan mountains of Arunachal Pradesh",
    "Trideep Dutta Photography",
  ),
  Assam: unsplashPhoto(HERITAGE_PHOTOS.bihu),
  Bihar: commonsPhoto(
    "Mahabodhi Temple, Bodh Gaya, Bihar, India.jpg",
    "Mahabodhi Temple at Bodh Gaya, Bihar",
    "Shubhrojit Misra",
  ),
  Chhattisgarh: commonsPhoto(
    "Chitrakote Falls, Chhattisgarh.jpg",
    "Chitrakote Falls in Bastar, Chhattisgarh",
    "Jashapd1",
  ),
  Goa: commonsPhoto(
    "Basilica of Bom Jesus, Goa.JPG",
    "The historic Basilica of Bom Jesus in Old Goa",
    "Kaustav.piku",
  ),
  Gujarat: commonsPhoto(
    "Adalaj ki Vav Gujarat 240A1370 72.jpg",
    "Carved stone corridors of Adalaj Stepwell, Gujarat",
    "Wikimedia Commons contributor",
  ),
  Haryana: commonsPhoto(
    "Brahma Sarovar, Kurukshetra.jpg",
    "Brahma Sarovar at Kurukshetra, Haryana",
    "आशीष_भटनागर",
  ),
  "Himachal Pradesh": commonsPhoto(
    "Traditional Wooden Temple Architecture in Himachal Pradesh.jpg",
    "Traditional carved wooden temple architecture in Himachal Pradesh",
    "Wikimedia Commons contributor",
  ),
  Jharkhand: commonsPhoto(
    "Chhau Dancers.jpg",
    "Chhau dancers performing in a village in Jharkhand",
    "Anupmahato",
  ),
  Karnataka: commonsPhoto(
    "The Stone Chariot, Hampi.jpg",
    "The stone chariot at the Vijaya Vittala Temple complex in Hampi, Karnataka",
    "Vinayak Kulkarni",
  ),
  Kerala: unsplashPhoto(HERITAGE_PHOTOS.kathakali),
  "Madhya Pradesh": commonsPhoto(
    "Sanchi Stupa, Sanchi, Madhya Pradesh.jpg",
    "The Great Stupa at Sanchi, Madhya Pradesh",
    "Suvro Banerjee",
  ),
  Maharashtra: commonsPhoto(
    "Ajanta Caves from Maharashtra state of India.jpg",
    "Rock-cut Buddhist cave architecture at Ajanta, Maharashtra",
    "Rashmi.parab",
  ),
  Manipur: commonsPhoto(
    "The Loktak Lake.jpg",
    "Floating phumdis on Loktak Lake, Manipur",
    "Sudiptorana",
  ),
  Meghalaya: commonsPhoto(
    "Root Bridges at Nonghriat.jpg",
    "Living root bridge at Nongriat, Meghalaya",
    "Sahil Dawka",
  ),
  Mizoram: commonsPhoto(
    "Cheraw Mizoram.jpg",
    "Cheraw bamboo dance performed in Mizoram",
    "Ramesh Lalwani",
  ),
  Nagaland: commonsPhoto(
    "Hornbill Festival Nagaland 01.jpg",
    "Traditional Naga dance during the Hornbill Festival",
    "Kaushik Mishra",
  ),
  Odisha: commonsPhoto(
    "Sun Temple Konark Odisha.jpg",
    "The carved stone Sun Temple at Konark, Odisha",
    "Maina Tudu",
  ),
  Punjab: commonsPhoto(
    "The Golden temple of Punjab Amritsar.jpg",
    "The Golden Temple reflected in the sacred pool at Amritsar, Punjab",
    "Anamika.004*21",
  ),
  Rajasthan: unsplashPhoto(HERITAGE_PHOTOS.rajasthan),
  Sikkim: commonsPhoto(
    "Rumtek Monastery, Sikkim.jpg",
    "Rumtek Monastery in Sikkim",
    "Sujay25",
  ),
  "Tamil Nadu": unsplashPhoto(HERITAGE_PHOTOS.bharatanatyam),
  Telangana: commonsPhoto(
    "Charminar at Hyderabad Telangana India.jpg",
    "Charminar, the historic landmark of Hyderabad, Telangana",
    "Wikimedia Commons contributor",
  ),
  Tripura: commonsPhoto(
    "Neer Mahal Palace, Tripura.jpg",
    "Neermahal Water Palace in Rudrasagar Lake, Tripura",
    "Abhijit1989",
  ),
  "Uttar Pradesh": commonsPhoto(
    "Taj Mahal, Agra, Uttar Pradesh.JPG",
    "The Taj Mahal in Agra, Uttar Pradesh",
    "Gurtoos",
  ),
  Uttarakhand: commonsPhoto(
    "Kedarnath Dham, Uttarakhand.jpg",
    "Kedarnath Temple beneath the Himalayan peaks in Uttarakhand",
    "Kakarrote",
  ),
  "West Bengal": unsplashPhoto(HERITAGE_PHOTOS.baul),
  "Andaman and Nicobar Islands": commonsPhoto(
    "Cellular Jail, Andaman Islands.jpg",
    "The historic Cellular Jail in the Andaman Islands",
    "Utkarsh Parate",
  ),
  Chandigarh: commonsPhoto(
    "Rock Garden in Chandigarh.jpg",
    "Sculptural installations at the Rock Garden of Chandigarh",
    "Gshashidhar125",
  ),
  "Dadra and Nagar Haveli and Daman and Diu": commonsPhoto(
    "Diu fort Diu india.jpg",
    "Historic Portuguese-era Diu Fort on the coast",
    "Sumit sharma",
  ),
  Delhi: commonsPhoto(
    "Red Fort, Delhi India.jpg",
    "The Red Fort in Old Delhi",
    "Pankajksharma92",
  ),
  "Jammu and Kashmir": commonsPhoto(
    "View of Dal Lake with Houseboats and Shikaras.jpg",
    "Houseboats and shikaras on Dal Lake in Srinagar, Jammu and Kashmir",
    "Vishalmgs",
  ),
  Ladakh: commonsPhoto(
    "Thiksey Monastery, Ladakh.jpg",
    "Thiksey Monastery overlooking the Ladakh landscape",
    "Duttasounak7",
  ),
  Lakshadweep: commonsPhoto(
    "LakshadweepIsland.jpg",
    "A low-lying coral island in Lakshadweep",
    "Lenish Namath",
  ),
  Puducherry: commonsPhoto(
    "Puducherry-French Quarter-WUS02326.jpg",
    "Heritage buildings along the French Quarter of Puducherry",
    "Rainer Halama",
  ),
};

const fallbackPhoto = unsplashPhoto(HERITAGE_PHOTOS.pottery);

export const statePhotoFor = (stateName?: string): StatePhoto =>
  (stateName && STATE_PHOTOS[stateName]) || fallbackPhoto;
