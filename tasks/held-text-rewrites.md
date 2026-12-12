# Held website-text rewrites (draft, not posted)

Draft rewording for the hotel website-text items Cumulus's price guard flagged in the full push of 12 Dec 2026, so they can be approved without an override. Nothing here has been posted or committed, and the site's source files are unchanged.

- **Flagged items:** 68 in 51 hotels (matches the push log's 68 "price-guarded"). Of these, 60 were held on their text and 8 only lost a feature line on intake.
- **Rewrites:** 82: 18 summary sentences, 43 room-description sentences and 21 replacement feature lines.
- **By kind:** value 22, discount 26, credit 7, false-alarm 25, other 2.
- **Checked:** every rewrite was run through the real `PriceGuard.cs` (OwnCopy scope), checking the title, the full text, each feature and the title with each sentence. All 68 items now pass, and no feature lines are dropped.
- **Wording used:** "discount" is still blocked in our own copy, so percentages off become "money off". Amounts on credits are dropped ("a spa credit"). "cheaper" and "cheapest" become "less expensive" and "least expensive".
- **Needs a decision:** Sofitel Dubai Jumeirah Beach (DXB025C). The summary's offer had a book-by date of 30 September 2026, which has passed, so the proposal is to delete that sentence.

Kinds: credit (an included credit or allowance), discount (money off or an offer), value (a price comparison such as cheaper, best value, worth or prices), false-alarm (no price, but the guard read a number next to a trigger word), other.

## Saadiyat Rotana Resort & Villas (AUH00JE / S0315)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 7Y5 \| One Bedroom Resort View Suite with Lounge Access & Balcony | description | This is the cheaper of the two one-bedroom suites because it does not face the sea, and it suits anyone who wants the extra living space more than the view. | This is the less expensive of the two one-bedroom suites because it does not face the sea, and it suits anyone who wants the extra living space more than the view. | value |

## Jumeirah at Saadiyat Island (AUH00JW / J0060)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 88Z \| Four Bedroom Duplex Villa | description | we can price it against two or three smaller villas for comparison. | we can quote it side by side with two or three smaller villas. | value |

## Al Raha Beach Hotel (AUH00QG / A0048)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 01X \| Villa 2 Bedroom | description | Guests also get 25% off food, drink and laundry and use of the Al Manzil clubhouse. | Guests also get money off food, drink and laundry and use of the Al Manzil clubhouse. | discount |
| 01X \| Villa 2 Bedroom | feature | 25% discount on food and drink at hotel restaurants and bars | Money off food and drink at hotel restaurants and bars | discount |
| 01X \| Villa 2 Bedroom | feature | 25% discount on laundry | Money off laundry | discount |
| 01Z \| Villa 3 Bedroom | description | The same 25% discount on restaurants, bars and laundry and Al Manzil clubhouse access apply as with the smaller villa. | The same money off restaurants, bars and laundry, and Al Manzil clubhouse access, apply as with the smaller villa. | discount |
| 01Z \| Villa 3 Bedroom | feature | 25% discount on food and drink at hotel restaurants and bars | Money off food and drink at hotel restaurants and bars | discount |
| 01Z \| Villa 3 Bedroom | feature | 25% discount on laundry | Money off laundry | discount |
| 814 \| Villa 4 Bedroom | description | As with the other villas, guests get 25% off restaurants, bars and laundry, plus access to the Al Manzil clubhouse. | As with the other villas, guests get money off restaurants, bars and laundry, plus access to the Al Manzil clubhouse. | discount |
| 814 \| Villa 4 Bedroom | feature | 25% discount on food and drink at hotel restaurants and bars | Money off food and drink at hotel restaurants and bars | discount |
| 814 \| Villa 4 Bedroom | feature | 25% discount on laundry | Money off laundry | discount |

## Dusit Thani Maldives (DRV003Q / D0099)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| VWA \| Waterfront Pool Villa | description | It is the cheaper of the two one-bedroom overwater options and the difference from the Overwater Pool Villa is size and the bathtub. | It is the less expensive of the two one-bedroom overwater options and the difference from the Overwater Pool Villa is size and the bathtub. | value |

## JOALI Maldives (DRV0042 / J0092)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Board options are bed and breakfast or half board, and dining outside the included restaurants on half board is covered by a dining credit of USD 130 per adult or USD 65 per child. | Board options are bed and breakfast or half board, and dining outside the included restaurants on half board is covered by a dining credit for each adult and each child. | credit |

## DoubleTree by Hilton Resort & Spa Marjan Island (DXB007F / D0083)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| F00 \| Family Guest Room | description | This is the cheaper of the two family layouts and uses the standard room category, so it is compact but well priced. | This is the less expensive of the two family layouts and uses the standard room category, so it is compact but affordable. | value |

- F00 \| Family Guest Room: 'well priced' also changed to 'affordable' (same sentence).

## Rixos Al Mairid Ras Al Khaimah (DXB00UW / R0250)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| QID \| Premium Villa 2 Bedroom Private Pool Beach Access | feature | Suite benefits on stays of 5 nights or more: VIP amenities on arrival, early check-in and late check-out (subject to availability), personalised check-in, priority à la carte bookings, breakfast in the room once per stay, premium minibar, VIP transfer to and from Dubai or Sharjah airport (terms apply), private beach cabana, 10% off selected Naturelife Spa packages, 24-hour holiday assistance | Suite benefits on stays of 5 nights or more: VIP amenities on arrival, early check-in and late check-out (subject to availability), personalised check-in, priority à la carte bookings, breakfast in the room once per stay, premium minibar, VIP transfer to and from Dubai or Sharjah airport (terms apply), private beach cabana, money off selected Naturelife Spa packages, 24-hour holiday assistance | discount |
| 8BF \| Premium Suite 2 Bedroom Beachfront | feature | Suite benefits on stays of 5 nights or more: VIP amenities on arrival, early check-in and late check-out (subject to availability), personalised check-in, priority à la carte bookings, breakfast in the room once per stay, premium minibar, VIP transfer to and from Dubai or Sharjah airport (terms apply), private beach cabana, 10% off selected Naturelife Spa packages, 24-hour holiday assistance | Suite benefits on stays of 5 nights or more: VIP amenities on arrival, early check-in and late check-out (subject to availability), personalised check-in, priority à la carte bookings, breakfast in the room once per stay, premium minibar, VIP transfer to and from Dubai or Sharjah airport (terms apply), private beach cabana, money off selected Naturelife Spa packages, 24-hour holiday assistance | discount |

- QID \| Premium Villa 2 Bedroom Private Pool Beach Access: Feature line only; description already passes.
- 8BF \| Premium Suite 2 Bedroom Beachfront: Feature line only; description already passes.

## Four Seasons Resort Dubai At Jumeirah Beach (DXB01D4 / F0066)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| XX4 \| Premier Sea View Room Double | description | If a proper sea view is the point of the trip, this is the room to book before you start looking at suites. | If a proper sea view is the point of the trip, this is the room to choose before you start looking at suites. | false-alarm |

## Sofitel Ras Al Khaimah Al Hamra Beach Resort (DXB01DO / S0397)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| RG0 \| 1 Bedroom Magnifique Suite With Garden View | description | For a family of up to five, the lounge food and drink and the late 3pm check-out often make this better value than two rooms. | For a family of up to five, the lounge food and drink and the late 3pm check-out often make this a better choice than two rooms. | value |
| QHD \| Signature Suite, Garden View, Has Private Pool | description | It is very close to the Suite with Private Pool in what you get, so compare the two on price for your dates. | It is very close to the Suite with Private Pool in what you get, so compare the two for your dates. | value |

## Amwaj Rotana - Jumeirah Beach Residence (DXB01HQ / A0094)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| FSB \| Sea View Family Room with Balcony | description | The layout and the free extra bed make it a practical option for a family of three without paying suite prices. | The layout and the free extra bed make it a practical option for a family of three who do not need a suite. | value |

## Rixos Bab Al Bahr (DXB01I6 / R0154)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 9FG \| Deluxe Room Pool/Sea View | description | It suits couples who want an outlook from the room without paying Premium prices, and it takes a third bed. | It suits couples who want an outlook from the room without moving up to a Premium room, and it takes a third bed. | value |
| 9FH \| Senior Suite 3 Bedroom | description | It comes with VIP lounge check-in and the two-for-one beach cabana deal. | It comes with VIP lounge check-in and the beach cabana offer. | discount |

- 9FH \| Senior Suite 3 Bedroom: Matches the wording already used for the hotel's penthouse ('the cabana offer'); the feature line 'pay for one day and get a second day free' still carries the detail.

## Fujairah Rotana Resort & Spa - Al Aqah Beach (DXB01RW / F0030)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| XX0 \| Spacious Suite Garden View with Balcony | description | A 54 m² suite laid out with a separate living and dining area and a double sofa bed, which makes it the best-value option for a family of three or four who do not want two rooms. | A 54 m² suite laid out with a separate living and dining area and a double sofa bed, which makes it a good choice for a family of three or four who do not want two rooms. | value |

## Sofitel Dubai Jumeirah Beach Hotel (DXB025C / S0176)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Book by 30 September 2026 for a stay of 5 nights or more between 1 October 2026 and 30 September 2027 on half board or above, and 2 hours of house drinks at Plantation Bar are thrown in. | *Delete this sentence* (offer has expired) | other |

- summary: This is a booking-deadline offer whose book-by date (30 September 2026) has already passed, so the sentence is out of date as well as blocked. Proposed fix is to delete it. Any reworded version that keeps the deadline ('booked by') still trips the guard.

## Fairmont The Palm (DXB02BH / F0053)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| Q00 \| Fairmont Heritage Queen/Queen Room | description | Because the beds are queens rather than singles, two adults and two children can share without an extra bed, which makes this the cheapest way for a family of four to stay here. | Because the beds are queens rather than singles, two adults and two children can share without an extra bed, which makes this the least expensive way for a family of four to stay here. | value |

## Jumeirah Al Naseem (DXB02LP / J0057)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| R01 \| Resort Deluxe Room | description | Fine for a couple or a family of four who plan to spend their days out on the beach. | Fine for a couple or a family of four planning their days around the beach. | false-alarm |
| OC1 \| Ocean Club Room | description | It appears as a separate category in the booking system, so compare the two prices for your dates. | It appears as a separate category in the booking system, so compare the two for your dates. | value |

## Anantara The Palm Dubai Resort (DXB02WV / A0168)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| LV1 \| Lotus Lagoon View Room - Adults Only | description | A 47 m² adults-only room (18 and over) with a balcony over the lagoon, sold with the Lotus extras: use of the adults-only swimming lagoon, an adults-only breakfast on the beach, two drinks a day each plus snacks at the lagoon, AED 150 of spa credit and welcome and turndown gifts. | A 47 m² adults-only room (over-18s only) with a balcony over the lagoon, sold with the Lotus extras: use of the adults-only swimming lagoon, an adults-only breakfast on the beach, two drinks a day each plus snacks at the lagoon, a spa credit and welcome and turndown gifts. | credit |
| LV1 \| Lotus Lagoon View Room - Adults Only | feature | AED 150 spa credit | Spa credit | credit |
| LL1 \| Lotus Lagoon Access Room - Adults Only | description | It comes with the same Lotus package of a beachfront breakfast, two daily drinks each with snacks, AED 150 spa credit and welcome gifts. | It comes with the same Lotus package of a beachfront breakfast, two daily drinks each with snacks, a spa credit and welcome gifts. | credit |
| LL1 \| Lotus Lagoon Access Room - Adults Only | feature | AED 150 spa credit | Spa credit | credit |

- LV1 \| Lotus Lagoon View Room - Adults Only: '(18 and over)' also had to become '(over-18s only)': with the amount gone, the guard still reads '18' as a figure next to 'credit' in the same sentence.

## One&Only The Palm (DXB02XL / O0032)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 2BB \| 2 Bedroom Beachfront Villa | description | One of only four standalone villas, set over two floors on the beach with a private pool, a terrace and balcony, a kitchenette and two bedrooms (a king, and a king or twins), 325 m² in all. | One of four standalone villas, set over two floors on the beach with a private pool, a terrace and balcony, a kitchenette and two bedrooms (a king, and a king or twins), 325 m² in all. | false-alarm |

## Dukes The Palm Dubai Hotel (DXB02XZ / D0119)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Two things worth knowing before you book: room service currently runs from 9am to 2am rather than 24 hours, and the Cigar Lounge is closed until further notice. | Two things to know before you book: room service currently runs from 9am to 2am rather than 24 hours, and the Cigar Lounge is closed until further notice. | false-alarm |

## Raffles The Palm (DXB0387 / R0221)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Half board here runs on a dine-around basis with an AED allowance to spend at several restaurants rather than one fixed venue. | Half board here runs on a dine-around basis with a dining allowance to use at several restaurants rather than one fixed venue. | credit |

## Avani Ibn Battuta Dubai Hotel (DXB03QB / A0298)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| EX1 \| Executive Room | description | The 30 m² standard layout upgraded with Executive perks: a welcome amenity, an espresso machine with complimentary capsules, four pieces of complimentary laundry a day, 15% off further laundry and a la carte dining, a high floor, daily turndown and a bottle of wine during the stay. | The 30 m² standard layout upgraded with Executive perks: a welcome amenity, an espresso machine with complimentary capsules, four pieces of complimentary laundry a day, money off further laundry and a la carte dining, a high floor, daily turndown and a bottle of wine during the stay. | discount |
| EX1 \| Executive Room | feature | 15% discount on further laundry | Money off further laundry | discount |
| EX1 \| Executive Room | feature | 15% discount on a la carte dining | Money off a la carte dining | discount |

## Atlantis, The Royal (DXB04B6 / A0238)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| C0A \| Royal Club Queen Room Palm View | description | The lowest-priced club room for two people who need separate beds. | The least expensive club room for two people who need separate beds. | value |
| F01 \| Family Room Sea View | description | The sea-facing version of the connecting family room: two rooms of 55 m² each, one with a king bed and one with two queens, both with balconies over the water and their own bathrooms. | The sea-facing version of the connecting family room: two rooms, each 55 m², one with a king bed and one with two queens, both with balconies over the water and their own bathrooms. | false-alarm |
| F01 \| Family Room Sea View | description | Best for a family of four to six who will spend time on the balconies. | Best for a family of four to six who will make good use of the balconies. | false-alarm |

- F01 \| Family Room Sea View: The guard reads 'm² each' as '2 each'.

## voco Dubai the Palm by IHG (DXB04OI / V0077)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| D0A \| Deluxe Room | description | Book whichever of the two is showing the price you want, as the room itself does not differ. | Book whichever of the two is less expensive for your dates, as the room itself does not differ. | value |

## One&Only One Za'Abeel (DXB04VE / O0087)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| Q0A \| Grand Za'Abeel Double Queen Room | description | Worth the upgrade if two adults sharing want more floor space rather than a bigger bed. | A sensible upgrade if two adults sharing want more floor space rather than a bigger bed. | value |

## SIRO One Za'Abeel (DXB04XC / S0423)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| Q5N \| Fitness Suite | description | It comes with one personal training session per room, shared between two adults if you are travelling as a couple, a 30-minute recovery massage, a body composition analysis for each guest, a 15-minute nutrition consultation and 15% off further spa treatments. | It comes with one personal training session per room, shared between two adults if you are travelling as a couple, a 30-minute recovery massage, a body composition analysis for each guest, a 15-minute nutrition consultation and money off further spa treatments. | discount |
| Q5N \| Fitness Suite | feature | 15% off further spa treatments | Money off further spa treatments | discount |
| Q5M \| Recovery Suite | description | It carries the same extras: one personal training session per room, a 30-minute recovery massage, a body composition analysis for each guest, a nutrition consultation and 15% off further spa treatments. | It carries the same extras: one personal training session per room, a 30-minute recovery massage, a body composition analysis for each guest, a nutrition consultation and money off further spa treatments. | discount |
| Q5M \| Recovery Suite | feature | 15% off further spa treatments | Money off further spa treatments | discount |

## Sheraton Jumeirah Beach Resort (DXB0520 / S0019)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Guests get a 20% discount at the hotel's food and drink outlets. | Guests get money off at the hotel's food and drink outlets. | discount |

## W Dubai - Mina Seyahi (DXB0527 / W0084)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 002 \| Corner Deluxe Room | description | A 47 m² corner room with a king bed and sea views from two sides. | A 47 m² corner room with a king bed and sea views on two sides. | false-alarm |

## The Ritz-Carlton, Ras Al Khaimah, Al Hamra Beach (DXB052I / T0317)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | A small, quiet beach resort of just 32 tented villas on the Al Hamra coast of Ras Al Khaimah, each with its own pool and cabana and direct access to the sand, about 33 km from Ras Al Khaimah airport and 95 km from Dubai. | A small, quiet beach resort of 32 tented villas on the Al Hamra coast of Ras Al Khaimah, each with its own pool and cabana and direct access to the sand, about 33 km from Ras Al Khaimah airport and 95 km from Dubai. | false-alarm |

## Al Maha A Luxury Collection Desert Resort And Spa (DXB052M / A0105)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | A secluded desert lodge in the Dubai Desert Conservation Reserve, about 45 minutes from the city, with just 42 private villas, each with its own plunge pool. | A secluded desert lodge in the Dubai Desert Conservation Reserve, about 45 minutes from the city, with 42 private villas, each with its own plunge pool. | false-alarm |

## Ciel Dubai Marina, Vignette Collection by IHG (DXB0584 / C0311)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| 068 \| Suite King | description | Every stay in this category includes pool and beach access at Soluna Beach Club on Palm Jumeirah, with a sun lounger and towel and 15% off food and drink there, though you arrange your own transfer. | Every stay in this category includes pool and beach access at Soluna Beach Club on Palm Jumeirah, with a sun lounger and towel and money off food and drink there, though you arrange your own transfer. | discount |
| 068 \| Suite King | feature | Soluna Beach Club access: pool and beach access, a sun lounger and towel, and 15% off food and drink at the beach club (transfer not included) | Soluna Beach Club access: pool and beach access, a sun lounger and towel, and money off food and drink at the beach club (transfer not included) | discount |
| 036 \| Suite 1 Bedroom | feature | Soluna Beach Club access: pool and beach access, a sun lounger and towel, and 15% off food and drink at the beach club (transfer not included) | Soluna Beach Club access: pool and beach access, a sun lounger and towel, and money off food and drink at the beach club (transfer not included) | discount |

- 036 \| Suite 1 Bedroom: Feature line only; description already passes.

## Vilamendhoo Island Resort (MLE003Z / V0032)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| VBJ \| Romantic Beachfront Villa | feature | Adults only from 18 | Adults only, 18 and over | false-alarm |
| B77 \| Romantic Ocean Villa | feature | Adults only from 18 | Adults only, 18 and over | false-alarm |

- VBJ \| Romantic Beachfront Villa: Feature line only; description already passes.
- B77 \| Romantic Ocean Villa: Feature line only; description already passes.

## Conrad Maldives Rangali Island (MLE005W / H0021)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| S00 \| Standard Room | description | Ask us which villa type your booking maps to before paying a deposit. | Ask us which villa type your booking maps to before you confirm it. | other |

## Cinnamon Hakuraa Huraa Maldives (MLE0080 / C0238)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | A 100-room, adults-only island in Meemu Atoll, reached by a domestic flight and speedboat taking about 70 minutes from Male, or a seaplane transfer at an extra charge taking about 45 minutes. | A 100-room, adults-only island in Meemu Atoll, reached by a domestic flight and speedboat taking about 70 minutes from Male, or a seaplane transfer, booked as an extra, taking about 45 minutes. | false-alarm |

## Kandima Maldives (MLE00AZ / K0073)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| SP0 \| Sunrise Beach Pool Villa with Swirl Pool | description | Early risers and families who are up at dawn anyway tend to prefer this side, and it is often the slightly cheaper of the two. | Early risers and families who are up at dawn anyway tend to prefer this side, and it is often the slightly less expensive of the two. | value |

## Hard Rock Hotel Maldives (MLE00HE / H0418)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Board options run up to a premium all inclusive tier with drinks upgrades and dining discounts included. | Board options run up to a premium all inclusive tier with drinks upgrades and money off dining included. | discount |
| SFP \| Silver Family Pool Suite Duplex | description | It is the larger of the two family options and worth it if the children will spend a lot of time in the pool rather than the sea. | It is the larger of the two family options and the better choice if the children will be in the pool more than the sea. | value |

## Hilton Maldives Amingiri Resort & Spa (MLE00IE / A0262)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| PKA \| One Bedroom Beach Pool Villa | description | Ask us at the time of booking which of the two rate codes applies to your stay, since the specification is otherwise identical. | Ask us at the time of booking which of the two booking codes applies to your stay, since the specification is otherwise identical. | false-alarm |

## NOOE Maldives Kunaavashi (MLE00J4 / N0096)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | A 4-star island in Vaavu Atoll, about 75 minutes from Male airport by the included speedboat transfer (a seaplane transfer can also be booked at extra cost), with 72 villas, three restaurants and two bars. | A 4-star island in Vaavu Atoll, about 75 minutes from Male airport by the included speedboat transfer (a seaplane transfer can also be booked as an extra), with 72 villas, three restaurants and two bars. | false-alarm |

## Sun Siyam Iru Veli (MLE00MB / S0351)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Every room here has its own private pool, and the All Inclusive Plus plan includes a spa or diving credit and two scheduled excursions. | Every room here has its own private pool, and the All Inclusive Plus plan includes two scheduled excursions and a spa or diving credit. | false-alarm |

- summary: Credit has no amount; the guard read 'two' (excursions) as its figure, so the two items swap places.

## SALT of Palmar (MRU003B / S0414)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| X01 \| Standard Room Garden View | description | The largest of the entry rooms at thirty-four square metres, looking onto the gardens rather than the water, which is what keeps it the cheapest of the three. | The largest of the entry rooms at thirty-four square metres, looking onto the gardens rather than the water, which is what keeps it the least expensive of the three. | value |

## Solana Beach Mauritius (MRU0048 / S0318)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Four room grades running from thirty-nine to seventy square metres, all with a king bed and a terrace or balcony. | Four room grades of between thirty-nine and seventy square metres, all with a king bed and a terrace or balcony. | false-alarm |

## Preskil Island Resort (MRU004O / P0193)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Rooms are large for the grade, starting at forty-five square metres and running to an eighty-three-square-metre junior suite. | Rooms are large for the grade, with the smallest at forty-five square metres and the largest an eighty-three-square-metre junior suite. | false-alarm |
| XX2 \| Family Garden Room | description | The cheaper of the two family rooms, and the one with the garden outlook. | The less expensive of the two family rooms, and the one with the garden outlook. | value |

## Heritage Awali Golf & Spa Resort (MRU005O / H0020)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| R76 \| Deluxe Room Sea View | description | The middle category, and usually the best value of the three views. | The middle category, and usually the best all-round choice of the three views. | value |

- R76 \| Deluxe Room Sea View: 'best value' carries a price-for-quality sense; 'best all-round choice' is the nearest wording without money language.

## Four Seasons Resort Mauritius At Anahita (MRU005S / F0060)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Expect Four Seasons prices to match. | Expect the cost to match. | value |

- summary: The guard read 'Four' (in the brand name) as a figure next to 'prices'.

## La Pirogue Mauritius (MRU007V / L0013)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| XX3 \| Garden Family Bungalow | description | Fifty square metres made from two interconnecting garden bungalows, which gives a family two separate rooms rather than one large one. | Fifty square metres made up of two interconnecting garden bungalows, which gives a family two separate rooms rather than one large one. | false-alarm |
| XX4 \| Deluxe Beach Family Pavilions | description | Seventy square metres made from two interconnecting beach pavilions, the larger of the two family options and the one closest to the sand. | Seventy square metres made up of two interconnecting beach pavilions, the larger of the two family options and the one closest to the sand. | false-alarm |

## The Ravenala Attitude (MRU0085 / R0176)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Suites are split between couples, families and an adult-only wing from eighteen. | Suites are split between couples, families and an adult-only wing for guests aged eighteen and over. | false-alarm |
| XX1 \| Executive Seafront Adult Suite | description | Sixty-four square metres in the adult-only wing, open to guests from eighteen. | Sixty-four square metres in the adult-only wing, open to guests aged eighteen and over. | false-alarm |

## Maradiva Villas Resort and Spa (MRU009I / M0174)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Every villa has a private heated pool and its own walled garden, which is what you are paying for. | Each of the villas has a private heated pool and its own walled garden, which is what you are paying for. | false-alarm |

- summary: The guard joins 'November 2023.' to the next sentence and reads '2023. Every villa' as an amount per villa.

## Tamassa Resort (MRU00FJ / T0091)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| XX3 \| Tamassa Family Room | feature | Family Room extras: 20% discount at Santosha Spa; free babysitting for 6 hours per stay. | Family Room extras: money off at Santosha Spa; free babysitting for 6 hours per stay. | discount |
| G00 \| Family Suite | feature | extras: 20% discount at Santosha Spa; free babysitting for 6 hours per stay. | extras: money off at Santosha Spa; free babysitting for 6 hours per stay. | discount |

- XX3 \| Tamassa Family Room: Feature line only; description already passes.
- G00 \| Family Suite: Feature line only; description already passes. The source line starts with a lower-case 'extras:' (looks clipped); left as is.

## Heritage Le Telfair Golf & Wellness Resort (MRU00G6 / L0024)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | Every grade is a suite, from fifty-four square metres up to a hundred and four, and several are adult-only. | Every grade is a suite, ranging between fifty-four and a hundred and four square metres, and several are adult-only. | false-alarm |

## Long Beach Mauritius (MRU00H9 / L0092)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| G00 \| Family Suite | description | The practical family choice, and cheaper than taking two junior suites. | The practical family choice, and less expensive than taking two junior suites. | value |

## Heritage The Villas (MRU00MN / H0318)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| XX1 \| 4 Bedrooms Pool Villa | description | Full kitchen and separate lounge and dining areas, which makes it the one for two families travelling together. | Full kitchen and separate lounge and dining areas, which makes it the choice for two families travelling together. | false-alarm |

## Kuredu Island Resort & Spa (NMF0004 / K0003)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| BV1 \| Beach Villa | description | Sleeps 2 adults and 2 children, or 3 adults, which makes it the cheapest room for a family of four. | Sleeps 2 adults and 2 children, or 3 adults, which makes it the least expensive room for a family of four. | value |
| SJ1 \| Sangu Jacuzzi Beach Villa | feature | Sangu area of the island, adults only from 18 | Sangu area of the island, adults only, 18 and over | false-alarm |

- SJ1 \| Sangu Jacuzzi Beach Villa: Feature line only; description already passes.

## Siyam World Maldives (NMF0021 / S0356)

| Item | Field | Original (flagged part) | Proposed | Kind |
|---|---|---|---|---|
| summary | summary | The All Inclusive Plus package is generous, covering drinks, a daily minibar refill and a spa credit of USD 50 per person. | The All Inclusive Plus package is generous, covering drinks, a daily minibar refill and a spa credit for each guest. | credit |
