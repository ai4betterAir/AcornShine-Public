// Separate public worked examples; these are not challenge questions or answer keys.
window.AcornAdvancedExamples = {
  "5M": {
    "A border of tiles": {
      "method": "Count the corners once.",
      "prompt": "A patio has 8 rows and 6 columns of tiles. How many lie on its outer edge?",
      "steps": [
        "Top and bottom rows: 2 × 6 = 12 tiles.",
        "The two sides have 8 − 2 = 6 extra tiles each, because their corners are already counted.",
        "12 + 2 × 6 = 24 tiles."
      ],
      "answer": "24 tiles",
      "visuals": [
        {
          "label": "Count the outer edge only",
          "figure": {
            "border": [
              8,
              6
            ]
          }
        }
      ]
    },
    "Catch the ferry": {
      "method": "Work backwards from the deadline.",
      "prompt": "A train leaves at 16:20. Arrive 8 minutes early; walking takes 19 minutes and buying a ticket takes 6 minutes. When should you leave?",
      "steps": [
        "Arrive by 16:20 − 8 min = 16:12.",
        "Walking and tickets require 19 + 6 = 25 minutes.",
        "16:12 − 25 min = 15:47."
      ],
      "answer": "15:47"
    },
    "Trail lights": {
      "method": "Count common multiples, including the starting point.",
      "prompt": "A 48 m trail has markers every 4 m and lamps every 6 m, starting at 0. How many markers have no lamp?",
      "steps": [
        "Markers occupy 0, 4, …, 48: 48 ÷ 4 + 1 = 13.",
        "The first positive common multiple is 12. Shared positions are 0, 12, 24, 36, 48.",
        "13 − 5 = 8."
      ],
      "answer": "8 markers"
    },
    "The rehearsal room": {
      "method": "There is one fewer gap than performances.",
      "prompt": "A music room is booked for 68 minutes. Each piece takes 12 minutes with a 4-minute changeover between pieces. What is the maximum playing time?",
      "steps": [
        "Four pieces and three gaps take 48 + 12 = 60 minutes.",
        "Five pieces and four gaps take 60 + 16 = 76 minutes, too long.",
        "Only the four pieces count as playing time: 4 × 12 = 48."
      ],
      "answer": "48 min"
    },
    "Rounding limits": {
      "method": "Find the lower edge of the rounding interval.",
      "prompt": "A two-day total rounds to 600 to the nearest hundred. Day one had 143 visitors. What is the least possible number on day two, rounding halves up?",
      "steps": [
        "The smallest integer rounding to 600 is 550.",
        "550 − 143 = 407.",
        "Check: 143 + 407 = 550, which rounds to 600; 549 would round to 500."
      ],
      "answer": "407 visitors"
    },
    "Packing the order": {
      "method": "Round up each stage separately.",
      "prompt": "A shop has 76 cups, keeps 18, then packs the rest in boxes of 6. Boxes come in packs of 4. How many packs are needed?",
      "steps": [
        "76 − 18 = 58 cups.",
        "58 ÷ 6 = 9 remainder 4, so 10 boxes are needed.",
        "10 ÷ 4 = 2 remainder 2: buy 3 packs."
      ],
      "answer": "3 packs"
    },
    "Missing marbles": {
      "method": "Undo the removal before splitting the ratio.",
      "prompt": "A jar originally has red and green beads in a 2:3 ratio. After 8 red beads are removed, 52 remain. How many green beads are there?",
      "steps": [
        "Original total: 52 + 8 = 60.",
        "There are 2 + 3 = 5 equal shares; each is 60 ÷ 5 = 12.",
        "Green beads: 3 × 12 = 36."
      ],
      "answer": "36 beads"
    },
    "A fair swap": {
      "method": "Use the total and difference, then undo the transfer.",
      "prompt": "After Zoe gives Luca 4 cards, Zoe has 6 more than Luca. Their total is 34 cards. How many did Zoe start with?",
      "steps": [
        "Remove the difference: 34 − 6 = 28.",
        "Split equally: Luca has 14; Zoe has 14 + 6 = 20.",
        "Undo her gift: 20 + 4 = 24."
      ],
      "answer": "24 cards"
    },
    "An open fence": {
      "method": "The gate is part of the perimeter.",
      "prompt": "A rectangular garden is 4 m longer than wide. It has 32 m of fencing and a 4 m gate. Find its area.",
      "steps": [
        "Perimeter = 32 + 4 = 36 m.",
        "Remove the two extra lengths: 36 − 8 = 28; width = 28 ÷ 4 = 7 m.",
        "Length = 11 m; area = 7 × 11 = 77 m²."
      ],
      "answer": "77 m²"
    },
    "The market receipt": {
      "method": "Subtract receipts to isolate one item.",
      "prompt": "5 rulers and one eraser cost $19; 2 identical rulers and an eraser cost $10. What do 3 erasers cost?",
      "steps": [
        "Three extra rulers cost $19 − $10 = $9, so each costs $3.",
        "One eraser costs $10 − 2 × $3 = $4.",
        "Three erasers cost 3 × $4 = $12."
      ],
      "answer": "$12"
    },
    "Ticket takings": {
      "method": "Multiply each change by its own price.",
      "prompt": "Adult tickets cost $8 and child tickets $5. Friday sells 9 adults and 6 children; Saturday sells 12 adults and 10 children. How much extra is collected Saturday?",
      "steps": [
        "Adults increase by 12 − 9 = 3: 3 × $8 = $24.",
        "Children increase by 10 − 6 = 4: 4 × $5 = $20.",
        "Add the extra income: $24 + $20 = $44."
      ],
      "answer": "$44",
      "visuals": [
        {
          "label": "Tickets sold",
          "figure": {
            "rows": [
              [
                "Day",
                "Adults",
                "Children"
              ],
              [
                "Friday",
                9,
                6
              ],
              [
                "Saturday",
                12,
                10
              ]
            ]
          }
        }
      ]
    },
    "Two reading days": {
      "method": "The second fraction uses the remaining amount.",
      "prompt": "A 180-page book is one-third read on Friday. On Saturday the reader finishes one-quarter of the unread pages. How many remain?",
      "steps": [
        "Friday: 180 ÷ 3 = 60 read, leaving 120.",
        "Saturday: 120 ÷ 4 = 30 read.",
        "120 − 30 = 90 pages remain."
      ],
      "answer": "90 pages"
    },
    "The gallery walls": {
      "method": "Pair the first and last terms.",
      "prompt": "Six rows contain 9, 12, 15, 18, 21 and 24 photos. How many photos altogether?",
      "steps": [
        "Pair the outside rows: 9 + 24 = 33.",
        "The other pairs are 12 + 21 = 33 and 15 + 18 = 33.",
        "3 × 33 = 99 photos."
      ],
      "answer": "99 photos"
    },
    "A delivery bonus": {
      "method": "Separate paid items from free ones.",
      "prompt": "A store offers one free sticker for every 4 purchased. How many must you pay for to receive at least 37 stickers?",
      "steps": [
        "Seven complete groups of 5 contain 35 stickers and cost 28 paid stickers.",
        "Two more paid stickers reach 37; they do not earn another free sticker.",
        "28 + 2 = 30 paid; 29 paid would yield only 36."
      ],
      "answer": "30 stickers"
    },
    "Cutting ribbons": {
      "method": "Express all pieces using the shortest length.",
      "prompt": "A 105 cm cord is cut into three pieces. The second is 7 cm longer than the first; the third is twice the second. Find the first length.",
      "steps": [
        "Call the first length x. Pieces are x, x + 7 and 2x + 14.",
        "Their sum is 4x + 21 = 105.",
        "4x = 84; x = 21. Check: 21 + 28 + 56 = 105."
      ],
      "answer": "21 cm"
    }
  },
  "6M": {
    "Undo two discounts": {
      "method": "Reverse the last discount first.",
      "prompt": "A jacket costs $69 after 25% off and a $6 voucher. How much was saved?",
      "steps": [
        "Undo the voucher: $69 + $6 = $75.",
        "$75 is 75% of the original; $75 ÷ 0.75 = $100.",
        "Savings = $100 − $69 = $31."
      ],
      "answer": "$31"
    },
    "Averages in pairs": {
      "method": "Convert means to totals.",
      "prompt": "The average of P and Q is 24 kg; the average of Q and R is 29 kg. P weighs 20 kg. Find R.",
      "steps": [
        "P + Q = 48; Q = 48 − 20 = 28.",
        "Q + R = 58.",
        "R = 58 − 28 = 30 kg."
      ],
      "answer": "30 kg"
    },
    "Painted towers": {
      "method": "Count exposed faces, not hidden contacts.",
      "prompt": "Four stacks in a 2×2 block have heights 2, 4 in the back row and 3, 1 in the front. All exposed faces except bases are painted. How many?",
      "steps": [
        "Four top faces; the outer sides contribute 2 × (2 + 4 + 3 + 1) = 20.",
        "Internal boundaries contribute height differences: 2, 2, 1 and 3, totalling 8.",
        "4 + 20 + 8 = 32 painted faces."
      ],
      "answer": "32 faces",
      "visuals": [
        {
          "label": "Stack heights",
          "figure": {
            "rows": [
              [
                "Row",
                "Left",
                "Right"
              ],
              [
                "Back",
                2,
                4
              ],
              [
                "Front",
                3,
                1
              ]
            ]
          }
        }
      ]
    },
    "The middle seat": {
      "method": "Count the named seats separately.",
      "prompt": "There are 12 seats to the left of Amira, 5 between Amira and Oscar, and 7 to Oscar's right. How many seats are in the row?",
      "steps": [
        "Add all unnamed seats: 12 + 5 + 7 = 24.",
        "Amira and Oscar each occupy one seat.",
        "24 + 2 = 26 seats."
      ],
      "answer": "26 seats"
    },
    "The faulty machine": {
      "method": "Compare the intended and incorrect expressions.",
      "prompt": "A machine should multiply by 5 then subtract 4. Instead it subtracts 4 then multiplies by 5. How far too small is its output?",
      "steps": [
        "Intended: 5x − 4.",
        "Faulty: 5(x − 4) = 5x − 20.",
        "Difference: (5x − 4) − (5x − 20) = 16, regardless of x."
      ],
      "answer": "16"
    },
    "Mirror and slide": {
      "method": "Undo translation, then reflect back.",
      "prompt": "A dot is reflected across x = 2 and moved 3 units right, ending at x = 1. Where did it begin?",
      "steps": [
        "Undo movement: 1 − 3 = −2.",
        "−2 is 4 units to the left of the mirror x = 2.",
        "The original is 4 units to its right: 2 + 4 = 6."
      ],
      "answer": "x = 6"
    },
    "A square frame": {
      "method": "Separate corner squares from the straight strips.",
      "prompt": "A square picture has a 3 cm uniform border covering 132 cm². Find the picture's area.",
      "steps": [
        "Four corner squares cover 4 × 9 = 36 cm².",
        "The remaining four strips total 132 − 36 = 96 cm², or 24 each.",
        "Side length = 24 ÷ 3 = 8 cm; picture area = 64 cm²."
      ],
      "answer": "64 cm²"
    },
    "Blending juice": {
      "method": "Add pure juice volumes before taking a portion.",
      "prompt": "Mix 300 mL at 40% juice and 500 mL at 60%. How much juice is in a 200 mL serving?",
      "steps": [
        "Pure juice: 300 × 0.40 = 120 mL and 500 × 0.60 = 300 mL.",
        "The 800 mL mixture contains 420 mL juice.",
        "200 mL is one-quarter of the mixture: 420 ÷ 4 = 105 mL."
      ],
      "answer": "105 mL"
    },
    "Balancing colours": {
      "method": "Use the difference in ratio parts.",
      "prompt": "Red and yellow counters are in a 5:3 ratio. Adding 12 yellow counters makes counts equal. How many counters were originally present?",
      "steps": [
        "The gap is 5 − 3 = 2 shares.",
        "2 shares = 12, so one share = 6.",
        "There were 8 shares total: 8 × 6 = 48."
      ],
      "answer": "48 counters"
    },
    "Map diversion": {
      "method": "Replace the closed section, rather than adding both.",
      "prompt": "A map uses 1 cm = 200 m. A 9 cm route loses a closed 2 cm segment and gains a 400 m detour. Walking at 60 m/min, how long does it take?",
      "steps": [
        "Open original route: (9 − 2) × 200 = 1400 m.",
        "Add the replacement: 1400 + 400 = 1800 m.",
        "1800 ÷ 60 = 30 minutes."
      ],
      "answer": "30 min"
    },
    "Remainder puzzle": {
      "method": "Keep only complete groups on both occasions.",
      "prompt": "53 cards are first split into piles of 6; discard leftover cards. Share the remaining cards among 5 teams equally. How many per team?",
      "steps": [
        "53 ÷ 6 gives 8 full piles, with 5 discarded.",
        "8 × 6 = 48 cards remain.",
        "48 ÷ 5 gives 9 per team, with 3 left over."
      ],
      "answer": "9 cards"
    },
    "Buying fabric": {
      "method": "Apply each rate only to the correct length.",
      "prompt": "Fabric costs $30/m for the first 0.8 m and $15/m thereafter. Find the price of 2 m.",
      "steps": [
        "First portion costs 0.8 × $30 = $24.",
        "Remaining length = 2 − 0.8 = 1.2 m; cost = 1.2 × $15 = $18.",
        "Total: $24 + $18 = $42."
      ],
      "answer": "$42"
    },
    "Team scores": {
      "method": "Compare increases per player, not whole-team points.",
      "prompt": "A team of 5 improves from 35 to 65 points; a team of 4 improves from 28 to 44. How much larger is the first team's mean increase?",
      "steps": [
        "First increase: (65 − 35) ÷ 5 = 6.",
        "Second increase: (44 − 28) ÷ 4 = 4.",
        "Difference: 6 − 4 = 2 points per player."
      ],
      "answer": "2 points",
      "visuals": [
        {
          "label": "Point totals",
          "figure": {
            "rows": [
              [
                "Team",
                "Players",
                "First",
                "Second"
              ],
              [
                "A",
                5,
                35,
                65
              ],
              [
                "B",
                4,
                28,
                44
              ]
            ]
          }
        }
      ]
    },
    "Correcting a mean": {
      "method": "Update the total, then divide by the new count.",
      "prompt": "Five students average 16. A score of 14 is corrected to 18, then a sixth student with 24 joins. Find the new mean.",
      "steps": [
        "Initial total: 5 × 16 = 80.",
        "Correction adds 4, and new score adds 24: total 108.",
        "108 ÷ 6 = 18."
      ],
      "answer": "18"
    },
    "A leaking tank": {
      "method": "Use net flow and convert cubic centimetres to litres.",
      "prompt": "A tank base is 80 cm × 25 cm. Water rises 9 cm. Inflow is 5 L/min and leakage is 2 L/min. How long?",
      "steps": [
        "Volume increase: 80 × 25 × 9 = 18,000 cm³.",
        "1,000 cm³ = 1 L, so 18 L is needed.",
        "Net flow = 3 L/min; 18 ÷ 3 = 6 minutes."
      ],
      "answer": "6 min"
    },
    "The display ratio": {
      "method": "Find one share from the stated difference.",
      "prompt": "Red, white and blue tile counts are in ratio 3:4:5. Blue exceeds red by 18. How many white tiles must be added to match red plus blue?",
      "steps": [
        "Two shares = 18; one share = 9.",
        "Red plus blue = 8 × 9 = 72; white = 4 × 9 = 36.",
        "72 − 36 = 36 white tiles."
      ],
      "answer": "36 tiles"
    },
    "Garden strips": {
      "method": "Subtract the path width twice from each dimension.",
      "prompt": "A 25 m × 18 m garden has a 2 m path around the inside. What planting area remains?",
      "steps": [
        "Width inside = 18 − 4 = 14 m.",
        "Length inside = 25 − 4 = 21 m.",
        "Area = 14 × 21 = 294 m²."
      ],
      "answer": "294 m²"
    },
    "Tickets returned": {
      "method": "Use the change in percentage points to obtain the total.",
      "prompt": "Sales fall from 70% to 55% after 24 returns. How many seats are unsold now?",
      "steps": [
        "15% of all seats = 24, so 1% = 1.6 seats.",
        "Total = 160 seats.",
        "Unsold = 45% × 160 = 72 seats."
      ],
      "answer": "72 seats"
    },
    "Exactly one sticker": {
      "method": "Subtract the overlap twice.",
      "prompt": "Lockers 1–60 receive a red sticker on multiples of 4 and a blue one on multiples of 6. How many have exactly one?",
      "steps": [
        "15 red and 10 blue stickers.",
        "Multiples of 12 receive both: 5 lockers.",
        "15 + 10 − 2 × 5 = 15."
      ],
      "answer": "15 lockers"
    },
    "Comparing hire plans": {
      "method": "Find the break-even point and move past it.",
      "prompt": "A costs $18 plus $4/h; B costs $7/h. After how many whole hours is A first strictly cheaper?",
      "steps": [
        "B costs $3 more per hour.",
        "18 ÷ 3 = 6 hours: the prices are equal.",
        "At 7 hours A costs $46; B costs $49."
      ],
      "answer": "7 hours"
    }
  },
  "SM": {
    "Road closure": {
      "method": "Subtract all routes that use the blocked edge.",
      "prompt": "A grid is 4 blocks wide and 2 high. Move only right or up from (0,0) to (4,2). The rightward edge from (1,1) to (2,1) is closed. How many routes remain?",
      "steps": [
        "Without the closure choose the two upward moves among six: 6 × 5 ÷ 2 = 15.",
        "There are 2 routes to (1,1), then 3 routes from (2,1) to the destination.",
        "Blocked routes = 2 × 3 = 6; 15 − 6 = 9."
      ],
      "answer": "9 routes",
      "visuals": [
        {
          "label": "Blocked eastbound edge",
          "figure": {
            "road": [
              4,
              2,
              1,
              1
            ]
          }
        }
      ]
    },
    "The weighted vote": {
      "method": "Calculate each actual count before combining.",
      "prompt": "A has 80 voters, 25% yes; B has 120 voters, 40% yes. How many no votes must change for 40% yes overall?",
      "steps": [
        "A has 20 yes and B has 48 yes: 68.",
        "Target is 40% of 200 = 80 votes.",
        "80 − 68 = 12 changes."
      ],
      "answer": "12 votes"
    },
    "The tiled courtyard": {
      "method": "Use the greatest common factor for tile size.",
      "prompt": "A 42 cm × 70 cm rectangle is tiled with the largest equal squares, without cuts. How many squares?",
      "steps": [
        "The greatest common factor of 42 and 70 is 14.",
        "There are 42 ÷ 14 = 3 rows and 70 ÷ 14 = 5 columns.",
        "3 × 5 = 15 squares."
      ],
      "answer": "15 tiles"
    },
    "The tablet contract": {
      "method": "Solve the strict inequality using whole months.",
      "prompt": "P charges $45 plus $3/month; Q charges $8/month. What is the last whole month when Q is cheaper?",
      "steps": [
        "Q loses $5 of its starting advantage each month.",
        "At 9 months the plans tie: 9 × $5 = $45.",
        "The last strictly cheaper month is 8."
      ],
      "answer": "8 months"
    },
    "The relay race": {
      "method": "Count ordered pairs, then remove self-pairs.",
      "prompt": "Of 10 runners, 2 can only start, 4 only finish and 4 can do either. How many ordered starter–finisher pairs use distinct runners?",
      "steps": [
        "Starters: 2 + 4 = 6. Finishers: 4 + 4 = 8.",
        "6 × 8 = 48 combinations including self-pairs.",
        "Each flexible runner causes one invalid self-pair: 48 − 4 = 44."
      ],
      "answer": "44 pairs"
    },
    "Two entrances": {
      "method": "Entries beyond unique visitors are the overlap.",
      "prompt": "Two gates record 63 entries in ratio 5:2. There are 51 unique visitors, each counted at most once per gate. How many used only the busier gate?",
      "steps": [
        "63 ÷ 7 = 9 per share; busier gate has 45 entries.",
        "63 − 51 = 12 visitors used both gates.",
        "45 − 12 = 33 used only the busier gate."
      ],
      "answer": "33 visitors"
    },
    "The next connection": {
      "method": "Find a shared departure before adding delay.",
      "prompt": "Buses depart every 8 min from 10:00 and every 12 min from 10:04. At the first shared departure after 10:20, the second is delayed 3 min. When does it leave?",
      "steps": [
        "One common time is 10:16 (16 ÷ 8 = 2, and 12 minutes after 10:04).",
        "They coincide every 24 minutes; next shared time is 10:40.",
        "Add the delay: 10:43."
      ],
      "answer": "10:43"
    },
    "The racing clock": {
      "method": "Use the real-to-display rate.",
      "prompt": "A fast clock advances 33 minutes every 30 real minutes. How many real minutes have passed after it displays a 396-minute advance?",
      "steps": [
        "396 ÷ 33 = 12 equal intervals.",
        "Each interval corresponds to 30 real minutes.",
        "12 × 30 = 360 real minutes."
      ],
      "answer": "360 min"
    },
    "The second number": {
      "method": "Maximise the upper numbers to minimise the lower pair.",
      "prompt": "Five distinct positive integers have mean and median 14. The largest is 23. What is the smallest possible second number?",
      "steps": [
        "Total = 70. The fourth is at most 22, so first + second ≥ 70 − 14 − 22 − 23 = 11.",
        "The second is larger than the first, so it must be at least 6.",
        "The list 5, 6, 14, 22, 23 totals 70 and satisfies every condition."
      ],
      "answer": "6"
    },
    "The two pumps": {
      "method": "Measure rates as fractions of the whole tank.",
      "prompt": "A fills a tank in 18 min; B in 36 min. Both run for 6 min, then B stops and a drain empties a full tank in 36 min. How much longer?",
      "steps": [
        "Use 36 equal parts; A adds 2 and B adds 1 per minute.",
        "After 6 minutes, 18 parts are filled and 18 remain.",
        "A with drain adds 2 − 1 = 1 part/min, needing 18 more minutes."
      ],
      "answer": "18 min"
    },
    "The restricted draw": {
      "method": "Restrict the sample space to the stated condition.",
      "prompt": "Draw two tokens without replacement from 4 red and 6 blue. Given at least one red, what is the probability of two red?",
      "steps": [
        "Red-red unordered pairs: 4 × 3 ÷ 2 = 6.",
        "Mixed pairs: 4 × 6 = 24. Blue-blue pairs are excluded.",
        "6 ÷ (6 + 24) = 1/5."
      ],
      "answer": "1/5"
    },
    "The crate order": {
      "method": "Compare each feasible number of the larger crate.",
      "prompt": "Small crates hold 4 jars for $7; large hold 9 for $14. Buy at least 31 jars with at least one of each. Find the minimum cost.",
      "steps": [
        "1 large needs 6 small: $56; 2 large need 4 small: $56.",
        "3 large need 1 small: $49; 4 large still need 1 small: $63.",
        "More large crates only increase cost. The minimum is $49 for 31 jars."
      ],
      "answer": "$49"
    },
    "A delivery deadline": {
      "method": "Convert remaining minutes to hours.",
      "prompt": "A rider must cover 18 km in 60 min. First 6 km take 15 min; a stop takes 15 min. What speed is needed for the last part?",
      "steps": [
        "Remaining distance = 12 km.",
        "Time left = 60 − 15 − 15 = 30 min = 0.5 h.",
        "Speed = 12 ÷ 0.5 = 24 km/h."
      ],
      "answer": "24 km/h"
    },
    "A faulty scale": {
      "method": "Use differences to eliminate the zero offset.",
      "prompt": "A scale reads 20 g empty and 520 g for a true 400 g. Together two parcels read 370 g; one reads 170 g. What is the true mass of the other?",
      "steps": [
        "The added parcel raises the reading by 200 g.",
        "A true 400 g adds 500 to the reading, so the conversion factor is 400/500.",
        "200 × 400/500 = 160 g."
      ],
      "answer": "160 g"
    },
    "Diagonal tiles": {
      "method": "Count boundary crossings once at lattice intersections.",
      "prompt": "A 10×6 tiled rectangle has a diagonal drawn from corner to corner. How many tile interiors does it cross?",
      "steps": [
        "Start in one tile. There are 9 vertical and 5 horizontal interior line crossings.",
        "GCF(10,6) = 2, so there is 1 shared interior crossing at a corner.",
        "1 + 9 + 5 − 1 = 14 interiors."
      ],
      "answer": "14 tiles"
    },
    "Making an open box": {
      "method": "Use the perimeter loss to find the cut size.",
      "prompt": "A 24 cm × 14 cm sheet has equal corner squares removed and folds into a box. Base perimeter is 52 cm. Find its volume.",
      "steps": [
        "Original perimeter = 76 cm; loss = 24 cm.",
        "Each of 4 sides loses two cut lengths overall: cut size = 24 ÷ 8 = 3 cm.",
        "Base is 18 × 8; volume = 18 × 8 × 3 = 432 cm³."
      ],
      "answer": "432 cm³"
    },
    "A changing club": {
      "method": "Restore equal starting groups.",
      "prompt": "A club starts with equal junior and senior numbers. Then 4 juniors leave and 6 seniors join; 42 members remain. How many junior–senior pairs are possible?",
      "steps": [
        "Original total was 42 + 4 − 6 = 40, or 20 in each group.",
        "Now juniors = 16 and seniors = 26.",
        "16 × 26 = 416 pairs."
      ],
      "answer": "416 pairs"
    },
    "Weighing fruit": {
      "method": "Find the remaining total before replacing a value.",
      "prompt": "Six boxes average 24 kg. Removing one leaves five averaging 20 kg. Adding a new one brings the six-box average to 26 kg. What does the new box weigh?",
      "steps": [
        "Remaining mass = 5 × 20 = 100 kg.",
        "New total = 6 × 26 = 156 kg.",
        "New box = 156 − 100 = 56 kg."
      ],
      "answer": "56 kg"
    },
    "Joining ropes": {
      "method": "Only later ropes lose length to an overlap.",
      "prompt": "Each rope is 17 cm long and a join overlaps by 4 cm. Fewest ropes to reach 90 cm?",
      "steps": [
        "First rope contributes 17 cm; subsequent ropes add 13 cm.",
        "Remaining length = 73 cm. Five additions give only 65; six give 78.",
        "Total ropes = 1 + 6 = 7."
      ],
      "answer": "7 ropes"
    },
    "Two new results": {
      "method": "Use the final mean change to recover the count.",
      "prompt": "A team's mean is 12. After one game the mean becomes 14; a further score of 7 lowers it to 13. What score raised the mean?",
      "steps": [
        "The last score is 7 below the previous mean of 14. A one-point mean drop means 7 games in total.",
        "There were 5 initial games, totalling 5 × 12 = 60.",
        "Six games total 6 × 14 = 84; new score = 84 − 60 = 24."
      ],
      "answer": "24"
    },
    "Racing on a loop": {
      "method": "Use relative speed and complete laps.",
      "prompt": "Two robots race in the same direction on a 90 m track at 7 m/s and 4 m/s. How many passes occur in 100 s, excluding the start?",
      "steps": [
        "Relative speed = 7 − 4 = 3 m/s.",
        "Lead grows to 300 m. Each full 90 m of lead means one pass.",
        "300 ÷ 90 = 3 full laps with 30 m left."
      ],
      "answer": "3 passes"
    },
    "Tournament matches": {
      "method": "Count unordered team pairs in each stage.",
      "prompt": "Eight teams play every other team once; the top four then play each other once more. How many matches?",
      "steps": [
        "First stage: 8 × 7 ÷ 2 = 28 matches.",
        "Extra stage: 4 × 3 ÷ 2 = 6 matches.",
        "28 + 6 = 34."
      ],
      "answer": "34 matches"
    },
    "A diluted solution": {
      "method": "The amount of juice stays constant.",
      "prompt": "A 36 L mixture has juice:water = 2:7. Add water until juice is exactly one-sixth. How much water?",
      "steps": [
        "9 shares = 36 L, so juice = 2 × 4 = 8 L.",
        "Final mixture must be 6 × 8 = 48 L.",
        "Add 48 − 36 = 12 L water."
      ],
      "answer": "12 L"
    },
    "Last common remainder": {
      "method": "Subtract the common remainder first.",
      "prompt": "Find the largest positive integer below 100 whose remainder is 2 when divided by 8 or 12.",
      "steps": [
        "Subtracting 2 makes the number divisible by both 8 and 12.",
        "LCM = 24. The greatest multiple below 98 is 96.",
        "Restore 2: 96 + 2 = 98, below 100."
      ],
      "answer": "98"
    },
    "The missing rectangle": {
      "method": "Subtract the cutout area and round up.",
      "prompt": "A 14 m × 9 m floor loses a 5 m × 3 m corner. Packs cover 4 m² each. How many whole packs are needed?",
      "steps": [
        "Full rectangle covers 126 m²; cutout covers 15 m².",
        "Remaining area = 111 m².",
        "111 ÷ 4 = 27 remainder 3, so 28 packs."
      ],
      "answer": "28 packs"
    },
    "The missing term": {
      "method": "Count ordinary increments and completed bonus cycles.",
      "prompt": "Start at 4, add 6 each step, plus 5 extra after every third addition. Find the value after 11 additions.",
      "steps": [
        "Ordinary increase: 11 × 6 = 66.",
        "Bonus occurs on additions 3, 6 and 9: 3 × 5 = 15.",
        "4 + 66 + 15 = 85."
      ],
      "answer": "85"
    },
    "The invoice range": {
      "method": "Use the difference between quotes to bound the hourly rate.",
      "prompt": "A fixed fee plus a whole-dollar hourly rate gives $41 for 3 hours. Seven hours cost strictly between $78 and $87. Find the greatest cost for 5 hours.",
      "steps": [
        "Four extra hours cost strictly between $37 and $46.",
        "The multiples of 4 in that range are 40 and 44, so hourly rate can be $10 or $11.",
        "Use $11 (fixed fee $8): $41 + 2 × $11 = $63."
      ],
      "answer": "$63"
    },
    "Equally spaced numbers": {
      "method": "Use symmetry about the mean.",
      "prompt": "Eight positive integers increase by 3 each step; their sum is 164. What is the product of the first and last?",
      "steps": [
        "Mean = 164 ÷ 8 = 20.5.",
        "Seven gaps total 21; each endpoint lies 10.5 from the mean.",
        "Endpoints = 10 and 31; product = 310."
      ],
      "answer": "310"
    },
    "Restoring a price": {
      "method": "Work backwards from the target total income.",
      "prompt": "A shop buys 20 cups for $6 each. Eight sell for $9 each. Desired total profit is $48. What average price is needed for the other cups?",
      "steps": [
        "Cost = 20 × $6 = $120; target income = $168.",
        "Already received 8 × $9 = $72, leaving $96.",
        "12 cups remain; $96 ÷ 12 = $8 each."
      ],
      "answer": "$8"
    },
    "The final page": {
      "method": "Count digits by number length, then subtract skipped digits.",
      "prompt": "How many digits are printed on pages 1–36 if multiples of 5 have no page number?",
      "steps": [
        "Pages 1–9 use 9 digits; 10–36 use 27 × 2 = 54, total 63.",
        "Skip 5 (one digit) and 10,15,20,25,30,35 (12 digits).",
        "63 − 13 = 50 digits."
      ],
      "answer": "50 digits"
    }
  },
  "5T": {
    "The hidden key": {
      "method": "Test each candidate against every statement.",
      "prompt": "A key is in a box A, B, C or D. Exactly two statements are true: (1) It is in A or B. (2) It is not C. (3) It is B. (4) It is C. Where is it?",
      "steps": [
        "For A, statements 1 and 2 are true; for B, 1, 2 and 3 are true.",
        "For C, only statement 4 is true; for D, only statement 2 is true.",
        "Only A makes exactly two statements true."
      ],
      "answer": "Box A"
    },
    "The photo line": {
      "method": "Fill fixed slots before moving people around.",
      "prompt": "Zara, Mila, Theo and Leo stand in four slots. Mila is second, Theo is immediately after Mila, Zara is not next to Mila. Where is Leo?",
      "steps": [
        "Place Mila in slot 2 and Theo in slot 3.",
        "Zara cannot use slot 1 because it neighbours Mila. She must use slot 4.",
        "The order is Leo, Mila, Theo, Zara; Leo is in slot 1."
      ],
      "answer": "Slot 1",
      "visuals": [
        {
          "label": "Completed order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4
              ],
              [
                "Leo",
                "Mila",
                "Theo",
                "Zara"
              ]
            ]
          }
        }
      ]
    },
    "Finishing order": {
      "method": "Treat adjacent runners as a block.",
      "prompt": "Four runners Zara, Leo, Mina and Omar finish with no ties. Leo immediately follows Zara; Mina finishes before Omar and after Leo. Who finishes first?",
      "steps": [
        "The pair Zara–Leo must stay together in that order.",
        "Mina must come after the pair, and Omar must follow Mina.",
        "Only Zara → Leo → Mina → Omar works."
      ],
      "answer": "Zara",
      "visuals": [
        {
          "label": "Completed order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4
              ],
              [
                "Zara",
                "Leo",
                "Mina",
                "Omar"
              ]
            ]
          }
        }
      ]
    },
    "A spinning pointer": {
      "method": "Add the moves, then take the remainder.",
      "prompt": "A wheel is numbered 0 to 8. Start at 0 and move clockwise 1, then 2, then 3 steps, continuing to 11 turns. Where does the pointer finish?",
      "steps": [
        "Pair the ends of 1 + 2 + … + 11: total 11 × 12 ÷ 2 = 66 steps.",
        "Each full circuit contains 9 steps.",
        "66 = 7 × 9 + 3. The remainder is 3."
      ],
      "answer": "3"
    },
    "The moving star": {
      "method": "Rotate the entire board around its centre.",
      "prompt": "On a 4×4 board the star starts in row 3, column 1. Rotate 90° clockwise. Where does it finish?",
      "steps": [
        "Number rows down and columns across starting from 1.",
        "On an n×n board, a clockwise turn changes (r,c) to (c,n+1−r).",
        "Substitute (3,1): (1,5−3) = (1,2)."
      ],
      "answer": "Row 1, column 2",
      "visuals": [
        {
          "label": "Start",
          "figure": {
            "star": [
              4,
              8
            ]
          }
        },
        {
          "label": "After clockwise rotation",
          "figure": {
            "star": [
              4,
              1
            ]
          }
        }
      ]
    },
    "A survey overlap": {
      "method": "Subtract the double-counted people.",
      "prompt": "All 24 children chose art or music or both. 15 chose art and 17 chose music. How many chose only art?",
      "steps": [
        "The two totals add to 32, but there are only 24 distinct children.",
        "32 − 24 = 8 took both.",
        "15 − 8 = 7 chose art only."
      ],
      "answer": "7 children"
    },
    "The entry rule": {
      "method": "Use the contrapositive, not the reverse.",
      "prompt": "If A is on, B is on. If C is on, B is off. B is off. What must be true about A?",
      "steps": [
        "If A were on, B would necessarily be on.",
        "But B is off, so A cannot be on.",
        "C may be on or off; its state is not determined."
      ],
      "answer": "A is off"
    },
    "Overlapping windows": {
      "method": "Make a union of shaded cells.",
      "prompt": "On a 3×3 board, panel A shades cells 1, 3, 5, 8; B shades 2, 3, 5, 9. Count cells shaded on neither.",
      "steps": [
        "The shared cells are 3 and 5.",
        "Union = 4 + 4 − 2 = 6 distinct shaded cells.",
        "9 − 6 = 3 cells are unshaded: 4, 6, 7."
      ],
      "answer": "3 cells",
      "visuals": [
        {
          "label": "Panels A and B",
          "figure": {
            "overlay": [
              3,
              [
                0,
                2,
                4,
                7
              ],
              [
                1,
                2,
                4,
                8
              ]
            ]
          }
        }
      ]
    },
    "Debate partners": {
      "method": "Check a proposed pair against all the rules.",
      "prompt": "Choose two of Zara, Ben, Clara, Eli. If Zara joins, Ben must join. Clara cannot join with Ben. At least one of Zara or Eli must join. Which of these pairs works: Zara–Clara, Ben–Clara, Clara–Eli?",
      "steps": [
        "Zara–Clara breaks the first rule because Ben is missing.",
        "Ben–Clara breaks the second rule, and neither Zara nor Eli joins.",
        "Clara–Eli satisfies every rule: Zara is absent, Ben is absent, Eli is included."
      ],
      "answer": "Clara and Eli"
    },
    "The fairest comparison": {
      "method": "Compare rates, not raw counts.",
      "prompt": "Team A has 9 successes from 12, B has 14 from 20, C has 6 from 10, D has 16 from 25. Which has the greatest success rate?",
      "steps": [
        "A = 9/12 = 75%; B = 14/20 = 70%.",
        "C = 6/10 = 60%; D = 16/25 = 64%.",
        "75% is the highest, even though D has more successes."
      ],
      "answer": "Team A",
      "visuals": [
        {
          "label": "Success rates",
          "figure": {
            "rows": [
              [
                "Team",
                "Successes",
                "Attempts",
                "Rate"
              ],
              [
                "A",
                9,
                12,
                "75%"
              ],
              [
                "B",
                14,
                20,
                "70%"
              ],
              [
                "C",
                6,
                10,
                "60%"
              ],
              [
                "D",
                16,
                25,
                "64%"
              ]
            ]
          }
        }
      ]
    }
  },
  "6T": {
    "Festival speakers": {
      "method": "Use the big gap to fix the ends, then place the pair.",
      "prompt": "Asha, Ben, Cara, Dev and Eli speak in five slots. Eli is four slots after Asha. Cara speaks immediately before Dev. Ben speaks before Cara. Who is third?",
      "steps": [
        "Asha must be first and Eli fifth.",
        "The middle slots are 2, 3, 4. Cara–Dev could occupy 2–3 or 3–4.",
        "If Cara is in 2, Ben cannot precede her in the remaining slots. So Ben is 2, Cara 3, Dev 4."
      ],
      "answer": "Cara",
      "visuals": [
        {
          "label": "Completed order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5
              ],
              [
                "Asha",
                "Ben",
                "Cara",
                "Dev",
                "Eli"
              ]
            ]
          }
        }
      ]
    },
    "Can a majority be claimed?": {
      "method": "Distinguish confirmed support from possible support.",
      "prompt": "Of 42 families, 26 reply to a survey. Seven replies oppose the proposal; the rest favour it. What minimum number support it?",
      "steps": [
        "Confirmed supporters = 26 − 7 = 19.",
        "The 16 non-respondents may all oppose it.",
        "Therefore only 19 are guaranteed; a majority would require at least 22."
      ],
      "answer": "19 families"
    },
    "The emergency switch": {
      "method": "Follow the chain of implications.",
      "prompt": "If A is off, B is off. If B is off, C is on. If D is on, A is off. A is off. What must be true about C?",
      "steps": [
        "Start from the known fact: A is off.",
        "First rule forces B off; second rule then forces C on.",
        "D is not forced by these facts. C is definitely on."
      ],
      "answer": "C is on"
    },
    "Reserve players": {
      "method": "Split into mutually exclusive cases.",
      "prompt": "Choose three from A, B, C, D, E. Exactly one of A and B joins. If A joins, C must join. C and D cannot both join. How many groups are possible?",
      "steps": [
        "If A joins, C joins, B and D are excluded, so only ACE is possible.",
        "If B joins and A is absent, choose two from C,D,E but not CD. This gives BCE and BDE.",
        "There are 1 + 2 = 3 groups."
      ],
      "answer": "3 groups"
    },
    "Reflected tile": {
      "method": "Update row and column after each transformation.",
      "prompt": "A star begins at row 2, column 4 of a 5×5 board. Turn clockwise 90°, then reflect left to right. Where is it now?",
      "steps": [
        "Clockwise: (r,c) → (c,6−r), giving (4,4).",
        "Left-right reflection: keep the row and replace column c with 6−c.",
        "(4,4) becomes (4,2)."
      ],
      "answer": "Row 4, column 2",
      "visuals": [
        {
          "label": "Start",
          "figure": {
            "star": [
              5,
              8
            ]
          }
        },
        {
          "label": "Clockwise",
          "figure": {
            "star": [
              5,
              18
            ]
          }
        },
        {
          "label": "Reflect left-right",
          "figure": {
            "star": [
              5,
              16
            ]
          }
        }
      ]
    },
    "The school council": {
      "method": "Use linked pairs and exclusive choices.",
      "prompt": "Choose three from A, B, C, D, E, F. A and B join together or not at all; exactly one of C and D joins; if B joins, C joins. Can A and D serve together?",
      "steps": [
        "If A joins, B must join.",
        "B forces C to join. C being included excludes D.",
        "Thus A and D cannot serve together."
      ],
      "answer": "No"
    },
    "The train seats": {
      "method": "Use positions that are the full row-length apart.",
      "prompt": "Six passengers sit in seats 1–6. Lina sits first. Noah is five places from Lina. Suri and Mo are equally far from opposite ends. Where must Noah sit?",
      "steps": [
        "A five-place separation in six seats can only use seats 1 and 6.",
        "Lina is in seat 1, so Noah takes seat 6.",
        "Suri and Mo can be placed symmetrically among the remaining seats, such as 2 and 5."
      ],
      "answer": "Seat 6",
      "visuals": [
        {
          "label": "One valid arrangement",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                "Lina",
                "Mo",
                "Other 1",
                "Other 2",
                "Suri",
                "Noah"
              ]
            ]
          }
        }
      ]
    },
    "A place on stage": {
      "method": "To prove a position is possible, construct a valid order.",
      "prompt": "Five dancers A, B, C, D, E perform. A is before B; C immediately follows B; D is not first; E is not next to A. Could C be fourth?",
      "steps": [
        "If C is fourth, B must be third.",
        "Try A first, D second, E fifth. All slots are filled.",
        "A,D,B,C,E meets every rule; therefore C can be fourth."
      ],
      "answer": "Yes",
      "visuals": [
        {
          "label": "Example valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5
              ],
              [
                "A",
                "D",
                "B",
                "C",
                "E"
              ]
            ]
          }
        }
      ]
    },
    "One layer only": {
      "method": "Subtract both appearances of every shared cell.",
      "prompt": "On a 3×3 grid, panel A shades 1, 2, 4, 6; B shades 2, 3, 6, 9. How many cells are shaded on exactly one layer?",
      "steps": [
        "A and B each shade 4 cells; shared cells are 2 and 6.",
        "Remove both counts for each shared cell: 8 − 2 × 2 = 4.",
        "Only 1, 3, 4 and 9 remain shaded on exactly one panel."
      ],
      "answer": "4 cells",
      "visuals": [
        {
          "label": "Panels A and B",
          "figure": {
            "overlay": [
              3,
              [
                0,
                1,
                3,
                5
              ],
              [
                1,
                2,
                5,
                8
              ]
            ]
          }
        }
      ]
    },
    "Testing one factor": {
      "method": "Keep all other variables unchanged.",
      "prompt": "A science trial uses groups of 4, 20 minutes and 3 sessions. To test group size, compare A: 6/25/3; B: 6/20/3; C: 4/20/4. Which trial is fair?",
      "steps": [
        "Group size must change, but time must remain 20 minutes and sessions 3.",
        "A changes time too; C keeps group size unchanged and changes sessions.",
        "Only B changes group size alone."
      ],
      "answer": "Trial B",
      "visuals": [
        {
          "label": "Trials",
          "figure": {
            "rows": [
              [
                "Trial",
                "Group",
                "Minutes",
                "Sessions"
              ],
              [
                "Original",
                4,
                20,
                3
              ],
              [
                "A",
                6,
                25,
                3
              ],
              [
                "B",
                6,
                20,
                3
              ],
              [
                "C",
                4,
                20,
                4
              ]
            ]
          }
        }
      ]
    },
    "Reports from the vault": {
      "method": "Create a truth-count table.",
      "prompt": "A code is in locker A, B, C, D or E. Exactly four reports are true: A or B; not C; A or D; not E; A; B or E. Which locker?",
      "steps": [
        "Evaluate the six reports for each proposed locker.",
        "Truth counts: A=5, B=4, C=1, D=3, E=2.",
        "The only locker that makes exactly four reports true is B."
      ],
      "answer": "Locker B"
    },
    "The alternating pattern": {
      "method": "Group complete cycles, then handle leftovers.",
      "prompt": "A robot repeats +8, −3, +2 steps. It starts at zero. Find the position after 14 moves.",
      "steps": [
        "A full cycle adds 8 − 3 + 2 = 7.",
        "14 = 4 complete cycles and 2 moves: 4 × 7 = 28.",
        "The last two moves add 8 − 3 = 5; position 33."
      ],
      "answer": "33"
    },
    "The visitor badge": {
      "method": "When each branch forces the same result, that result is certain.",
      "prompt": "If X is off, either Y is off or Z is on (or both). If Y is off, W is on. If Z is on, W is on. X is off. What follows?",
      "steps": [
        "X off guarantees at least one of the two conditions.",
        "If Y is off, W is on. If Z is on, W is also on.",
        "Every allowed branch forces W on, even if both occur."
      ],
      "answer": "W is on"
    },
    "Two closed gates": {
      "method": "Wait only until the relevant gate opens.",
      "prompt": "Start walking at 10:05. Gate 1 is 9 minutes away and opens at 10:18. Gate 2 is another 17 minutes away and opens at 10:32. When can you pass Gate 2?",
      "steps": [
        "Arrive at Gate 1 at 10:14 and wait until 10:18.",
        "Walk 17 minutes from 10:18, reaching Gate 2 at 10:35.",
        "Gate 2 is already open at 10:35, so no further wait is needed."
      ],
      "answer": "10:35"
    },
    "Rolling the cube": {
      "method": "Track all faces in a fixed orientation.",
      "prompt": "A cube has top A, bottom B, front C, back D, left E, right F. Roll right, then away from you. Which face is on top?",
      "steps": [
        "Rolling right brings the old left face E to the top; front C and back D stay unchanged.",
        "Rolling away brings the current front face C to the top.",
        "The order of moves matters. The final top is C."
      ],
      "answer": "C",
      "visuals": [
        {
          "label": "Face position after each roll",
          "figure": {
            "rows": [
              [
                "Move",
                "Top",
                "Bottom",
                "Front",
                "Back",
                "Left",
                "Right"
              ],
              [
                "Start",
                "A",
                "B",
                "C",
                "D",
                "E",
                "F"
              ],
              [
                "Right",
                "E",
                "F",
                "C",
                "D",
                "B",
                "A"
              ],
              [
                "Away",
                "C",
                "D",
                "F",
                "E",
                "B",
                "A"
              ]
            ]
          }
        }
      ]
    }
  },
  "ST": {
    "Science delegates": {
      "method": "Branch on a linked pair and then apply the remaining rules.",
      "prompt": "Choose four of A,B,C,D,E,F. Exactly one of A,B joins. C and D join together or neither joins. If C joins, E joins. A and E cannot both join. How many groups?",
      "steps": [
        "If C and D join, E is forced. A is excluded, so B completes BCDE.",
        "If C,D stay out, four places would require A,B,E,F, breaking exactly one of A,B.",
        "Only BCDE is possible."
      ],
      "answer": "1 group"
    },
    "Turning the transparency": {
      "method": "Rotate first, then compare the sets.",
      "prompt": "On a 3×3 grid A shades cells 1,2,5,8. B shades 1,4,5,9. Rotate B clockwise, then count cells shaded on exactly one panel.",
      "steps": [
        "Clockwise maps B's cells 1→3, 4→2, 5→5, 9→7.",
        "Rotated B is {2,3,5,7}; overlap with A is {2,5}.",
        "Exactly one = 4 + 4 − 2 × 2 = 4."
      ],
      "answer": "4 cells",
      "visuals": [
        {
          "label": "A and B before rotation",
          "figure": {
            "overlay": [
              3,
              [
                0,
                1,
                4,
                7
              ],
              [
                0,
                3,
                4,
                8
              ]
            ]
          }
        },
        {
          "label": "A and B after rotating B",
          "figure": {
            "overlay": [
              3,
              [
                0,
                1,
                4,
                7
              ],
              [
                1,
                2,
                4,
                6
              ]
            ]
          }
        }
      ]
    },
    "An impossible reading": {
      "method": "Follow forced conditions until a contradiction appears.",
      "prompt": "If P is off, Q is on or R is on. If R is on, S is on. If S is on, T is off. If Q is off, T is on. R is on. Could Q be off?",
      "steps": [
        "R on forces S on, which forces T off.",
        "Assuming Q off would force T on.",
        "T cannot be both on and off. Q off is impossible."
      ],
      "answer": "Q cannot be off"
    },
    "Two views of towers": {
      "method": "Use row and column maxima as bounds.",
      "prompt": "Four stacks on a 2×2 base are at least one cube high. Front and back row maxima are 6 and 4. Left and right column maxima are 6 and 2. Find the fewest cubes.",
      "steps": [
        "The height 6 must be at the front-left intersection.",
        "Back height 4 cannot be in the right column, capped at 2, so place it back-left.",
        "The right column needs a 2 to attain its maximum, and the other stack is 1. Total = 6 + 4 + 2 + 1 = 13."
      ],
      "answer": "13 cubes",
      "visuals": [
        {
          "label": "One minimum arrangement",
          "figure": {
            "rows": [
              [
                "Row",
                "Left",
                "Right"
              ],
              [
                "Back",
                4,
                1
              ],
              [
                "Front",
                6,
                2
              ]
            ]
          }
        }
      ]
    },
    "Reverse the pattern": {
      "method": "Undo moves in reverse order.",
      "prompt": "A star finishes at row 3, column 1 of a 4×4 grid. Moves were clockwise 90°, reflect left-right, then shift right one cell with wrapping. Where did it start?",
      "steps": [
        "Undo shift: column 1 moves back to column 4, giving (3,4).",
        "Undo reflection: column becomes 5 − 4 = 1, giving (3,1).",
        "Undo clockwise with a counterclockwise turn: (r,c) → (5−c,r), giving (4,3)."
      ],
      "answer": "Row 4, column 3",
      "visuals": [
        {
          "label": "Final position",
          "figure": {
            "star": [
              4,
              8
            ]
          }
        },
        {
          "label": "Undo shift",
          "figure": {
            "star": [
              4,
              11
            ]
          }
        },
        {
          "label": "Undo reflection",
          "figure": {
            "star": [
              4,
              8
            ]
          }
        },
        {
          "label": "Original position",
          "figure": {
            "star": [
              4,
              14
            ]
          }
        }
      ]
    },
    "Conflicting witnesses": {
      "method": "Count all reports, including exclusions.",
      "prompt": "A key is in A,B,C,D or E. Exactly three reports are true: not A; B or D; not D; E; A or E. Which box?",
      "steps": [
        "Test each location against all five reports, treating every reported exclusion as a separate condition.",
        "Counts: A=2, B=3, C=2, D=2, E=4.",
        "Only B gives three true reports."
      ],
      "answer": "Box B"
    },
    "Signals at sea": {
      "method": "Use half-open minute intervals and repeating cycles.",
      "prompt": "Light A is on for 2 minutes then off for 3. B is on for 3 minutes then off for 3. Both start on at minute zero. How many of the first 18 whole minutes have both on?",
      "steps": [
        "A is on at 0,1,5,6,10,11,15,16.",
        "B is on at 0,1,2,6,7,8,12,13,14.",
        "Intersection is 0,1,6: 3 whole minutes. Minute 18 is outside the interval."
      ],
      "answer": "3 minutes"
    },
    "Bird counting shifts": {
      "method": "Use maximum gaps and eliminate impossible slots.",
      "prompt": "Seven people use slots 1–7. A and B are six places apart; B is later than A. C is four places after A. D is not next to C. Which slot must C take?",
      "steps": [
        "Only slots 1 and 7 are six places apart. Therefore A=1 and B=7.",
        "C is four places after A, so C=5.",
        "The other clues are compatible (for instance D=2). No other C slot is possible."
      ],
      "answer": "Slot 5",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              [
                "A",
                "D",
                "E",
                "F",
                "C",
                "G",
                "B"
              ]
            ]
          }
        }
      ]
    },
    "Exhibition schedule": {
      "method": "Place a linked pair, then test positional limits.",
      "prompt": "Six presenters A–F use slots 1–6. B follows A immediately; F is three places after B; F is sixth; C is before A. What position must A take?",
      "steps": [
        "F=6, so B=3.",
        "B immediately follows A, therefore A=2.",
        "C fits before A in slot 1. D and E fit slots 4 and 5."
      ],
      "answer": "Slot 2",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                "C",
                "A",
                "B",
                "D",
                "E",
                "F"
              ]
            ]
          }
        }
      ]
    },
    "The last weekday": {
      "method": "Write one complete cycle of recurring weekdays.",
      "prompt": "A duty begins on weekday 2 of a 7-day cycle and recurs every 4 days. Occurrences on days 6 or 7 are cancelled. How many of its first 12 scheduled duties take place?",
      "steps": [
        "Cycle: 2,6,3,7,4,1,5, then repeat.",
        "Five of the first seven occur. The next five are 2,6,3,7,4, of which three occur.",
        "Total = 5 + 3 = 8."
      ],
      "answer": "8 duties"
    },
    "School interviews": {
      "method": "A valid schedule establishes possibility.",
      "prompt": "Six people A–F attend interviews in slots 1–6. A is first; B is two places after A; D is before E; C is not next to B. Could E be fifth?",
      "steps": [
        "A=1, B=3. To avoid adjacency with B, C can occupy slot 6.",
        "Place E=5 and D=2, leaving F=4.",
        "A,D,B,F,E,C obeys every clue, so fifth is possible."
      ],
      "answer": "Yes",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                "A",
                "D",
                "B",
                "F",
                "E",
                "C"
              ]
            ]
          }
        }
      ]
    },
    "The concert line": {
      "method": "Use symmetric positions and end constraints.",
      "prompt": "Seven acts A–G perform. A is first, B is last, C and D are equally far from opposite ends, and D is five places after A. Who is second?",
      "steps": [
        "D is in slot 6.",
        "Opposite-end symmetric positions add to 8 in a seven-slot line.",
        "C must be at 8 − 6 = 2; all other acts fit the remaining positions."
      ],
      "answer": "C",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              [
                "A",
                "C",
                "E",
                "F",
                "G",
                "D",
                "B"
              ]
            ]
          }
        }
      ]
    },
    "Opposite corners": {
      "method": "Pair each cube face with its opposite.",
      "prompt": "A cube net has belt A,B,C,D and flap E above B, F below B. A corner touches A,B,E. Which faces touch the opposite corner?",
      "steps": [
        "In the four-face belt, A is opposite C and B is opposite D.",
        "The two flaps E and F are opposite.",
        "Replace every face by its opposite: A→C, B→D, E→F."
      ],
      "answer": "C, D, F",
      "visuals": [
        {
          "label": "Unfolded cube",
          "figure": {
            "net": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F"
            ]
          }
        }
      ]
    },
    "Evidence against improvement": {
      "method": "Compare rates over equal time units.",
      "prompt": "Before a change a club averaged 12 successes/h. Attendance is unchanged. Which result disproves a claim that the rate stayed the same or improved: A 26 in 2 h, B 35 in 3 h, C 48 in 4 h?",
      "steps": [
        "A requires 24 successes to match baseline; 26 exceeds it.",
        "B requires 36; 35 falls short. C requires 48 and meets it.",
        "Only B has a lower rate than 12 per hour."
      ],
      "answer": "B"
    },
    "A counterexample": {
      "method": "Keep the original rule true but make the conclusion false.",
      "prompt": "All badge holders with a circle also have a square. A claim says all circle holders have a star. Which record disproves the claim: A circle+square+star; B circle only; C circle+square?",
      "steps": [
        "A satisfies the claim, so is not a counterexample.",
        "B breaks the original rule; it is not an allowed record.",
        "C has a circle and square but no star, satisfying the rule while disproving the claim."
      ],
      "answer": "C"
    },
    "The combined result": {
      "method": "Calculate subgroup rates and weighted overall rates separately.",
      "prompt": "A succeeds on 72/90 easy and 1/10 hard tasks. B succeeds on 9/10 easy and 18/90 hard tasks. Is B better in each category? Is A better overall?",
      "steps": [
        "Easy: A=80%, B=90%. Hard: A=10%, B=20%. B has the higher rate in both categories.",
        "A overall = 73/100 = 73%; B overall = 27/100 = 27%.",
        "Both claims hold because A attempted mostly the easier tasks. Compare totals, not the simple average of rates."
      ],
      "answer": "Both claims",
      "visuals": [
        {
          "label": "Rates by task type",
          "figure": {
            "rows": [
              [
                "Task",
                "A",
                "B"
              ],
              [
                "Easy",
                "72/90",
                "9/10"
              ],
              [
                "Hard",
                "1/10",
                "18/90"
              ],
              [
                "Overall",
                "73/100",
                "27/100"
              ]
            ]
          }
        }
      ]
    },
    "Grid detours": {
      "method": "Replace positive jumps one at a time.",
      "prompt": "Start at zero. Make exactly 9 jumps, each +4 or −7. Find the smallest non-negative finish.",
      "steps": [
        "All forward jumps reach 36.",
        "Replacing a +4 with −7 reduces the total by 11.",
        "36 − 3 × 11 = 3; replacing four gives −8, so 3 is the smallest non-negative finish."
      ],
      "answer": "3"
    },
    "Counting true statements": {
      "method": "Find a candidate with the exact truth count.",
      "prompt": "A key is in A,B,C,D,E or F. Exactly five reports hold: C; not B; A or D; not E; A; not F. Which box?",
      "steps": [
        "Compute counts for each of the six possible locations.",
        "A=5, B=2, C=4, D=4, E=2, F=2.",
        "Only A gives five true reports; it fails the first report only."
      ],
      "answer": "Box A"
    },
    "The cooking order": {
      "method": "Construct an order instead of assuming all apparent positions work.",
      "prompt": "Seven cooks A–G use slots 1–7. B immediately follows A, B is before D, D and E are equally far from opposite ends, and C is not seventh. Could E be first?",
      "steps": [
        "E=1 forces D=7 because symmetric slots add to 8.",
        "Choose A=2, B=3; C=4, F=5, G=6.",
        "E,A,B,C,F,G,D satisfies all conditions. First is possible."
      ],
      "answer": "Yes",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              [
                "E",
                "A",
                "B",
                "C",
                "F",
                "G",
                "D"
              ]
            ]
          }
        }
      ]
    },
    "The archive rules": {
      "method": "Deduce what is forced even through reverse implications.",
      "prompt": "If A is off, B is off or C is on. If C is on, D is on. If B is off, E is on. If E is on, D is off. E is on. What must be true about C?",
      "steps": [
        "E on forces D off.",
        "If C were on, D would be on, contradicting the forced off state.",
        "Therefore C must be off. This is the contrapositive of the C→D rule."
      ],
      "answer": "C is off"
    },
    "Crossing the bridge": {
      "method": "Combine the gap with symmetry.",
      "prompt": "Six travellers A–F cross in slots 1–6. A and B are equally far from opposite ends. C is two slots after A. A is fourth. Who must be third?",
      "steps": [
        "Mirror slots in a six-slot row add to 7.",
        "A=4, so B=7−4=3.",
        "C=6, which is compatible; no other person can be third."
      ],
      "answer": "B",
      "visuals": [
        {
          "label": "One valid order",
          "figure": {
            "rows": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                "D",
                "E",
                "B",
                "A",
                "F",
                "C"
              ]
            ]
          }
        }
      ]
    },
    "The travelling die": {
      "method": "Track top, bottom, front, back and side faces after every roll.",
      "prompt": "A cube begins top A, bottom B, front C, back D, left E, right F. Roll away, left, towards you. What is now on top?",
      "steps": [
        "After away: top C, bottom D, front B, back A, left E, right F.",
        "After left: top F, bottom E, front B, back A, left C, right D.",
        "After towards you: the old back A becomes the top."
      ],
      "answer": "A",
      "visuals": [
        {
          "label": "Face position after each roll",
          "figure": {
            "rows": [
              [
                "Move",
                "Top",
                "Bottom",
                "Front",
                "Back",
                "Left",
                "Right"
              ],
              [
                "Start",
                "A",
                "B",
                "C",
                "D",
                "E",
                "F"
              ],
              [
                "Away",
                "C",
                "D",
                "B",
                "A",
                "E",
                "F"
              ],
              [
                "Left",
                "F",
                "E",
                "B",
                "A",
                "C",
                "D"
              ],
              [
                "Towards",
                "A",
                "B",
                "F",
                "E",
                "C",
                "D"
              ]
            ]
          }
        }
      ]
    },
    "A moving stencil": {
      "method": "Apply transformations in the given order, including wraparound.",
      "prompt": "A star starts at row 1, column 4 of a 4×4 board. Reflect top-bottom, turn clockwise, then shift right one column with wrapping. Where is it?",
      "steps": [
        "Top-bottom reflection gives (4,4).",
        "Clockwise gives (4,5−4) = (4,1).",
        "Shift right gives (4,2)."
      ],
      "answer": "Row 4, column 2",
      "visuals": [
        {
          "label": "Start",
          "figure": {
            "star": [
              4,
              3
            ]
          }
        },
        {
          "label": "Reflect top-bottom",
          "figure": {
            "star": [
              4,
              15
            ]
          }
        },
        {
          "label": "Clockwise",
          "figure": {
            "star": [
              4,
              12
            ]
          }
        },
        {
          "label": "Shift right",
          "figure": {
            "star": [
              4,
              13
            ]
          }
        }
      ]
    },
    "The awards panel": {
      "method": "Propagate requirements to find an incompatible pair.",
      "prompt": "Choose three of A,B,C,D,E,F. A and B join together or neither joins. C requires B. D cannot join B. Exactly one of E and F joins. Can A and D serve together?",
      "steps": [
        "If A joins, B must join.",
        "But D and B cannot join together, so D would be excluded.",
        "A and D are incompatible, regardless of the other choices."
      ],
      "answer": "No"
    },
    "Museum volunteers": {
      "method": "Check every rule against the proposed group.",
      "prompt": "Choose four from A,B,C,D,E,F,G. A requires C; exactly one of A,B joins; B cannot join D; at least one of E,F joins; C and G join together or neither joins. Which group works: A,C,E,G or B,C,D,F?",
      "steps": [
        "A,C,E,G includes C with A, excludes B, includes E and pairs C with G.",
        "B,C,D,F breaks B–D incompatibility and includes C without G.",
        "Only A,C,E,G meets all rules."
      ],
      "answer": "A, C, E, G"
    },
    "The disputed locker": {
      "method": "Use a matrix of yes/no values, not guesses.",
      "prompt": "A key is in A,B,C,D,E or F. Exactly five of six reports are true: B; not C; D or A; not E; A or F; not F. Which box?",
      "steps": [
        "For each box, tally one for each true report.",
        "Counts: A=5, B=4, C=2, D=4, E=2, F=3.",
        "Only A has exactly five true reports."
      ],
      "answer": "Box A"
    },
    "Parcel codes": {
      "method": "Count choices below and above the first number.",
      "prompt": "Create a three-digit code with distinct digits 1–7. First digit is even, second is smaller than first, third larger. How many codes?",
      "steps": [
        "First 2 gives 1 × 5 = 5 codes.",
        "First 4 gives 3 × 3 = 9; first 6 gives 5 × 1 = 5.",
        "Add the separate cases: 5 + 9 + 5 = 19."
      ],
      "answer": "19 codes"
    },
    "What is guaranteed?": {
      "method": "Minimise the overlap by maximising the separate failures.",
      "prompt": "Of 40 entrants, 33 pass task 1 and 29 pass task 2. What minimum number pass both?",
      "steps": [
        "Task 1 has 7 failures; task 2 has 11 failures.",
        "At most 18 different entrants fail at least one task, if failures do not overlap.",
        "40 − 18 = 22 must pass both. Separate failure groups show this is attainable."
      ],
      "answer": "22 entrants"
    },
    "Checking a claim": {
      "method": "Combine positive and negative changes across the whole centre.",
      "prompt": "A new programme gains 34 visits; its old sessions lose 19. Other programmes change as A: −8,−7; B: −9,−9; C: −4,−8. Which case proves total visits increased?",
      "steps": [
        "Programme net change = 34 − 19 = +15.",
        "Case A: 15−8−7=0. Case B: 15−9−9=−3.",
        "Case C: 15−4−8=+3, so total visits rose only in C."
      ],
      "answer": "Case C"
    },
    "Checkpoint logic": {
      "method": "Follow the implications from the known starting state.",
      "prompt": "If A is on, B is off. If A is off, B is on. If B is off, C is on. If C is on, D is on. A is on. What must be true of D?",
      "steps": [
        "A on forces B off.",
        "B off forces C on.",
        "C on forces D on. The chain is independent of other unknown switches."
      ],
      "answer": "D is on"
    }
  }
};
