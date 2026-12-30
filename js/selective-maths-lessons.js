// Teaching material only. The assessment generators and marking keys stay private.
// Each entry contains title, rule, example, two steps, a new question and its explanation.
export const lessons={
  types:[
    "Angle types",
    "An angle measures the turn between two rays meeting at a vertex. The length of each arm makes no difference. In ∠ABC the middle letter B names the vertex.",
    "A quarter turn is 90°. Which type is a turn of 225°?",
    "Acute is between 0° and 90°. Right is exactly 90°. Obtuse is between 90° and 180°. Straight is 180°.",
    "Reflex is between 180° and 360°. So 225° is reflex. A full revolution is 360°.",
    "A small turn measures 73°. What is the reflex angle between the same arms?",
    "360° − 73° = 287°. The two paths make a full turn."
  ],
  right:[
    "Right & complementary",
    "Perpendicular lines meet at right angles. A little square marks 90°. Two angles are complementary if they total 90°, even when they are drawn apart.",
    "A diagonal brace makes 34° with a vertical post. What angle does it make with level ground?",
    "The post and ground form a right angle. The two parts inside the corner total 90°.",
    "90° − 34° = 56°. The pair is complementary.",
    "A right triangle has an acute angle of 27°. Find its other acute angle.",
    "180° − 90° − 27° = 63°. The two acute angles fill the remaining 90°."
  ],
  line:[
    "Straight & supplementary",
    "A straight angle is a half turn. Supplementary angles add to 180°. Adjacent angles share an arm and a vertex without overlapping. They are supplementary only if their outer arms form a line.",
    "Three neighbouring angles along a ruler are 41°, 68° and a missing angle.",
    "Combine the known parts first. 41° + 68° = 109°.",
    "The missing part is 180° − 109° = 71°. Check that all three total 180°.",
    "A turn is 18° greater than a right angle. Find its supplement.",
    "The turn is 108°. Its supplement is 180° − 108° = 72°."
  ],
  cross:[
    "Crossing lines",
    "When two straight lines cross, vertically opposite angles are equal. Each neighbour completes a straight line. Opposite angles are equal because both are supplementary to the same neighbour.",
    "Two paths cross at 64°. Find the other three angles.",
    "The angle across the crossing is also 64°. Each neighbour is 180° − 64° = 116°.",
    "All four total 64° + 116° + 64° + 116° = 360°.",
    "An angle at a crossing is 117°. What is the sum of its two neighbours?",
    "Each is 63°, so together they make 126°."
  ],
  point:[
    "Around a point",
    "One full turn around a point is 360°. Include every sector exactly once. If several sectors are equal, remove the known parts before dividing.",
    "Three equal paths share the turn left after a 114° garden bed. How wide is each sector?",
    "360° − 114° = 246° left for the three sectors.",
    "246° ÷ 3 = 82° each. Check 3 × 82° + 114° = 360°.",
    "A wheel has 16 equally spaced spokes. Find the gap between neighbouring spokes.",
    "There are 16 gaps around the closed wheel. 360° ÷ 16 = 22.5°."
  ],
  triangle:[
    "Triangle angles",
    "The three interior angles of a triangle total 180°. An isosceles triangle has two equal sides and equal angles opposite those sides. An equilateral triangle has three 60° angles.",
    "A roof has a 74° peak between two equal rafters. Find the base angles.",
    "Take away the peak. The base angles share 180° − 74° = 106°.",
    "Each is 106° ÷ 2 = 53°. If the two equal angles are given instead, subtract both.",
    "Two base angles are 17° smaller than the peak. They are equal. Find the peak.",
    "Remove the extra 17°, then share 163° equally. Each base angle is 54⅓°, so the peak is 71⅓°."
  ],
  exterior:[
    "Triangle exterior",
    "Extend one side of a triangle. The exterior angle and its neighbouring interior angle form a straight line. The exterior angle equals the sum of the two interior angles at the other vertices.",
    "A triangle has a 127° exterior angle. One distant interior angle is 58°. Find both unknown interior angles.",
    "The inside angle beside the exterior is 180° − 127° = 53°.",
    "The other distant angle is 127° − 58° = 69°. Check 53° + 58° + 69° = 180°.",
    "Two distant angles are 39° and 82°. Find the exterior angle and its neighbour.",
    "The exterior is 121°. The neighbouring interior is 59°."
  ],
  quad:[
    "Four-sided shapes",
    "One diagonal splits a convex quadrilateral into two triangles, giving 360° inside. Opposite angles of a parallelogram are equal. Neighbours add to 180°. Squares and rectangles have four right angles.",
    "A parallelogram has a corner of 112°. What are the other angles?",
    "The opposite angle is 112°. Split the remaining 136° equally between the neighbours.",
    "The four angles in order are 112°, 68°, 112°, 68°.",
    "Three corners of a quadrilateral measure 93°, 121° and 78°. What is missing?",
    "360° − (93° + 121° + 78°) = 68°. Equal opposite angles were never stated here."
  ],
  polygon:[
    "Polygon angles",
    "A polygon has straight sides and is closed. From one vertex of a convex n-sided polygon, draw diagonals to all non-neighbouring vertices. This makes n − 2 triangles. The interior sum is (n − 2) × 180°.",
    "A seven-sided garden has six interior angles totalling 766°. Find the last one.",
    "A heptagon makes 7 − 2 = 5 triangles. The seven angles total 5 × 180° = 900°.",
    "The missing angle is 900° − 766° = 134°. For an irregular polygon the angles need not be equal.",
    "A polygon’s interior angles total 2,340°. How many sides does it have?",
    "Divide by 180° to get 13 triangles. Add 2 to get 15 sides."
  ],
  regular:[
    "Regular polygons",
    "A regular polygon has equal sides and equal angles. Walking around its boundary makes one complete turn. Each exterior turn is 360° ÷ n. Each interior angle is 180° minus that turn.",
    "A regular polygon has interior angles of 156°. How many sides does it have?",
    "One exterior angle is 180° − 156° = 24°.",
    "Number of sides = 360° ÷ 24° = 15. The interior sum is 15 × 156° = 2,340°.",
    "What is the difference between an exterior and an interior angle of a regular octagon?",
    "Exterior 360° ÷ 8 = 45°. Interior 135°. Their difference is 90°."
  ],
  ratioAngles:[
    "Ratios & bisectors",
    "A bisector divides an angle into two equal parts. For unequal parts, identify the whole turn first. Divide by the sum of the ratio numbers to find one part.",
    "Two supplementary angles are in the ratio 3 to 7. Find the larger angle.",
    "Supplementary means 180°. There are 3 + 7 = 10 parts, each worth 18°.",
    "The larger angle is 7 × 18° = 126°. The other is 54°. A complementary pair would share only 90°.",
    "Three angles around a point are in the ratio 2 to 3 to 7. Bisect the largest. How big is each half?",
    "One part is 360° ÷ 12 = 30°. Half of 7 × 30° is 105°. In a triangle, start with 180° instead."
  ],
  squareAngles:[
    "Square diagonals",
    "A square’s diagonal bisects both corners it touches. The two diagonals cross at right angles. A rectangle that is not a square does not have these same angle properties.",
    "Compare a corner beside a diagonal with an angle at the centre of a square.",
    "At a corner the diagonal splits 90° into two angles of 45°.",
    "At the centre four equal angles share 360°, so each measures 90°.",
    "A ray bisects one of the 45° angles at a corner. What angle does it make with the nearest side?",
    "45° ÷ 2 = 22.5°. This is half of a half corner."
  ],
  turn:[
    "Compass & turns",
    "Clockwise follows the hands of a clock. From north, clockwise goes east, south, west and back to north. Each step is 90°. A diagonal compass step is 45°. Track opposite turns with opposite signs.",
    "A sailor faces north, turns 135° clockwise, then 45° anticlockwise. Where is she facing?",
    "The net clockwise turn is 135° − 45° = 90°.",
    "She faces east. To undo the net turn, turn 90° anticlockwise. To continue clockwise to north takes 270°.",
    "Starting west, make three 45° clockwise turns. Where do you finish?",
    "West → north-west → north → north-east. The total turn is 135°."
  ],
  clockAngles:[
    "Clock hands",
    "A clock has 12 equal gaps of 30°. The minute hand turns 360° ÷ 60 = 6° per minute. The hour hand moves 30° per hour, or 0.5° per minute. Check whether the question asks for the smaller angle or a directed turn.",
    "What is the smaller angle at 4:20?",
    "From 12, the minute hand has turned 20 × 6° = 120°. The hour hand has turned 4 × 30° + 20 × 0.5° = 130°.",
    "The gap is 10°. If the difference exceeds 180°, subtract it from 360° for the smaller angle.",
    "How long does it take the minute hand to travel through 138°?",
    "138° ÷ 6° per minute = 23 minutes. At an exact hour, count 30° per gap from 12."
  ],
  parallel:[
    "Parallel lines",
    "A transversal cuts across two lines. When the lines are parallel, corresponding angles in matching positions are equal. Alternate interior angles on opposite sides of the transversal are equal. Interior angles on the same side add to 180°.",
    "A road crosses two parallel streets at an acute angle of 62°. Find the matching acute and neighbouring obtuse angles.",
    "The corresponding acute angle at the next crossing is 62°.",
    "The adjacent obtuse angle is 180° − 62° = 118°. Look for parallel markings before using these rules.",
    "Two same-side interior angles on parallel lines are 3 equal parts and 2 equal parts. Find them.",
    "Each part is 180° ÷ 5 = 36°. The angles are 108° and 72°."
  ],
  boundary:[
    "Fences & openings",
    "Perimeter measures the distance around the outside in length units. A rectangle has two pairs of equal sides. For fencing, trace only the sides that need material.",
    "A 19 m by 7 m garden has a long side along a wall and a 2 m gate opposite.",
    "Trace the three exposed edges. 19 + 7 + 7 = 33 m.",
    "Leave out the gate. Buy 33 − 2 = 31 m of fence.",
    "A rectangle needs 41 m for three sides. The two equal short sides are 9 m each. How long is the fourth side?",
    "The exposed long side is 41 − 18 = 23 m. The opposite wall is also 23 m."
  ],
  rect:[
    "Rectangles & tiles",
    "Area counts square units covering a surface. Multiply length by width in matching units. To recover one dimension, divide area by the other dimension.",
    "A 6 m by 4 m kitchen needs tiles measuring 50 cm by 50 cm.",
    "Convert 50 cm to 0.5 m. One tile covers 0.5 × 0.5 = 0.25 m².",
    "The floor covers 24 m², so 24 ÷ 0.25 = 96 tiles. A grid of 12 by 8 confirms it.",
    "What would the tiles cost at $17 per square metre?",
    "Multiply the area by the price per square metre. 24 × $17 = $408."
  ],
  equalP:[
    "Equal perimeters",
    "For a rectangle, half the perimeter is length + width. For a regular polygon, perimeter is the side length times the number of sides. Equal perimeters can enclose different areas.",
    "A 14 cm by 8 cm rectangle and a square have the same perimeter. Which encloses more?",
    "The perimeter is 44 cm. The square has sides of 44 ÷ 4 = 11 cm.",
    "The square covers 121 cm² and the rectangle 112 cm², a difference of 9 cm².",
    "A regular hexagon shares a 42 cm perimeter with a rectangle 6 cm wide. Find the hexagon side and rectangle length.",
    "42 ÷ 6 = 7 cm per hexagon side. The length is 42 ÷ 2 − 6 = 15 cm."
  ],
  baseHeight:[
    "Triangles & parallelograms",
    "The perpendicular height reaches the base at 90°. A parallelogram can be rearranged into a rectangle. Two congruent triangles make a parallelogram, so one triangle uses half the product.",
    "A triangular banner covers 54 cm² with a 12 cm base. What is its height?",
    "Double the area to recover base × height. 2 × 54 = 108 cm².",
    "Height = 108 ÷ 12 = 9 cm. A parallelogram with the same base and height covers 108 cm².",
    "A parallelogram’s base is 15 cm, its sloping side 10 cm and its height 8 cm. Find its area.",
    "Use the perpendicular height. 15 × 8 = 120 cm²."
  ],
  composite:[
    "Joined shapes & holes",
    "Split a compound shape into non-overlapping pieces or subtract holes from an enclosing rectangle. A shared edge disappears twice from the sum of two perimeters.",
    "A 4 m by 3 m shed is joined along 3 m of an 8 m by 5 m hall. What are the combined floor area and outer perimeter?",
    "Area = 12 + 40 = 52 m². The separate perimeters are 14 m and 26 m.",
    "Remove both copies of the shared wall. 14 + 26 − 2 × 3 = 34 m.",
    "Two 2 m by 1.5 m windows are cut out of a 32 m² wall. What area needs paint?",
    "Each window covers 3 m². Subtract 6 m² to leave 26 m²."
  ],
  border:[
    "Paths & borders",
    "A border of equal width runs along both ends of each dimension. Subtract twice its width for an inside border, or add twice its width for an outside border.",
    "A garden has perimeter 40 m and is 4 m longer than it is wide. A 1 m path runs just inside it.",
    "The sides sum to 20 m. Remove the extra 4 m and halve 16 m to get 8 m wide and 12 m long.",
    "Inner dimensions are 6 m by 10 m. The path covers 96 − 60 = 36 m².",
    "A 2 cm frame surrounds the outside of a 9 cm square photo. How much area is frame?",
    "The outer side is 13 cm. Frame area = 169 − 81 = 88 cm²."
  ],
  resize:[
    "Scale factors",
    "If every length is multiplied by k, perimeter is multiplied by k and area by k². When only one dimension changes, use its factor alone.",
    "A 5 cm by 8 cm flag is enlarged to three times its original length and width.",
    "The new dimensions are 15 cm by 24 cm. Perimeter grows from 26 cm to 78 cm.",
    "Area grows from 40 cm² to 360 cm². The factor is 3 × 3 = 9.",
    "A rectangle doubles in length and halves in width. What happens to its area?",
    "The two factors multiply to 2 × ½ = 1. Area stays the same."
  ],
  circle:[
    "Circles",
    "The radius goes from centre to edge. The diameter is twice the radius. Circumference is π × diameter. Area is π × radius².",
    "A circular badge is 14 cm across. How much paper and edging would it need?",
    "Radius = 14 ÷ 2 = 7 cm. Paper area = 49π cm².",
    "Edging length = 14π cm. Keep π until the last step unless a value is specified.",
    "What is the perimeter of half this badge cut along the diameter?",
    "Half the circumference plus the straight cut gives (7π + 14) cm."
  ],
  parts:[
    "Parts & wholes",
    "A denominator counts equal parts in one whole. The numerator counts how many you have. To simplify, divide both numbers by their greatest common factor.",
    "A pack holds 36 pencils. Twelve are green. What fraction is another colour?",
    "There are 36 − 12 = 24 other pencils. Keep all 36 in the denominator.",
    "24/36 = 2/3 after dividing both numbers by 12.",
    "What fraction of a full tray remains when 5 of 14 equal slices are taken?",
    "14/14 − 5/14 = 9/14."
  ],
  mixed:[
    "Mixed numbers",
    "An improper fraction can contain whole groups of the denominator. Divide to count complete groups. Keep the remainder over the original denominator.",
    "Turn 3 5/8 into eighths, then check by division.",
    "Each whole contains eight eighths. 3 × 8 + 5 = 29 eighths.",
    "29/8 = 3 5/8 because 29 ÷ 8 gives 3 remainder 5.",
    "How many complete metres can be cut from 41/6 m?",
    "41 ÷ 6 gives 6 complete metres and 5/6 m left."
  ],
  compare:[
    "Compare fractions",
    "Equivalent fractions multiply the top and bottom by the same non-zero number. Use equal denominators, or compare twice each numerator with its denominator to judge against a half.",
    "Which is larger, 7/12 or 5/9?",
    "Both exceed a half. Split both wholes into 36 equal parts.",
    "7/12 = 21/36 and 5/9 = 20/36. The difference is 1/36.",
    "Which is closer to a half, 4/9 or 3/5?",
    "4/9 falls short by 1/18. 3/5 exceeds it by 1/10. The smaller gap is 1/18, so 4/9 is closer."
  ],
  spacing:[
    "Number-line intervals",
    "Count gaps between marks. Divide the distance from start to end by the number of gaps. Move right to increase a value and left to decrease it.",
    "There are seven marks including 0 and 2. Find the fourth mark.",
    "Six gaps span two units. Each gap measures 2 ÷ 6 = 1/3.",
    "The fourth mark is three gaps from 0, so it is 1.",
    "From 1, move five spaces left, each of size 1/8. Where do you land?",
    "8/8 − 5/8 = 3/8."
  ],
  mid:[
    "Midpoints & density",
    "A midpoint is the average of two endpoints. You can always find another fraction between distinct fractions by halving their gap.",
    "Find a fraction halfway between 3/7 and 4/7.",
    "Express the endpoints as 6/14 and 8/14 to create space between the numerators.",
    "The midpoint is 7/14 = 1/2. Each gap is 1/14.",
    "Find another value strictly between 3/7 and that midpoint.",
    "Write 3/7 and 1/2 as 12/28 and 14/28. Their midpoint is 13/28."
  ],
  unit:[
    "Unit fractions",
    "A unit fraction has numerator 1. To find one share, divide by the denominator. To rebuild the whole from one share, multiply by the denominator.",
    "Three sevenths of a team are 12 swimmers. How big is the team?",
    "One seventh is 12 ÷ 3 = 4 swimmers.",
    "All seven shares make 7 × 4 = 28 swimmers.",
    "How many are in the other four sevenths?",
    "4 × 4 = 16 swimmers. Check 12 + 16 = 28."
  ],
  sum:[
    "Add & subtract",
    "Use the same whole and a common denominator. Change both numerators to count the new units. Combine the numerators and simplify.",
    "Combine 3/4 L of water and 5/6 L of juice.",
    "Twelfths fit both quarters and sixths. 3/4 = 9/12 and 5/6 = 10/12.",
    "9/12 + 10/12 = 19/12 = 1 7/12 L.",
    "How much more juice than water is there?",
    "Subtract the same converted amounts. 10/12 − 9/12 = 1/12 L."
  ],
  regroup:[
    "Borrow & regroup",
    "When subtracting mixed numbers, exchange one whole for enough fractional parts. When adding, regroup every complete denominator as a whole.",
    "A 4 1/6 m strip loses 1 3/4 m. How much remains?",
    "Use twelfths. Exchange 4 2/12 for 3 14/12. The cut is 1 9/12.",
    "3 14/12 − 1 9/12 = 2 5/12 m.",
    "Add 2 7/8 m to 1 3/4 m.",
    "3 m + 13/8 m contains an extra whole, giving 4 5/8 m."
  ],
  missingF:[
    "Missing parts",
    "Draw the target total as a bar. Subtract the known pieces to find a missing addend. If the starting value is missing, undo each change in reverse order.",
    "A jug ended with 1 1/4 L after 2/3 L was poured out. What was in it at first?",
    "Replace the amount poured out. 5/4 + 2/3 = 15/12 + 8/12.",
    "The jug began with 23/12 = 1 11/12 L.",
    "What must be added to 7/10 to make 2?",
    "20/10 − 7/10 = 13/10 = 1 3/10."
  ],
  combineF:[
    "Several changes",
    "Treat a loss as a move left and a gain as a move right. Combine repeated amounts before subtracting. Add or subtract fractions of the same starting quantity only.",
    "Two equal sides of a triangle measure 5/6 m each. Its third side is 3/4 m. Find the perimeter.",
    "Two equal lengths make 10/6 m. Use twelfths for the last addition.",
    "20/12 + 9/12 = 29/12 = 2 5/12 m.",
    "A budget uses 2/5 on books and 1/4 on pens. What fraction remains?",
    "1 − 8/20 − 5/20 = 7/20."
  ],
  overlapF:[
    "Overlap & gaps",
    "If two fractions count some of the same objects, subtract the overlap once. A gap between two values is the larger minus the smaller.",
    "Of one class, 3/5 play tennis, 1/2 swim and 1/5 do both. What fraction do either or both?",
    "Counting both groups gives 6/10 + 5/10 = 11/10, which counts some children twice.",
    "Subtract 2/10 to get 9/10. The remaining 1/10 do neither.",
    "Two points lie 3/8 on either side of 1. What is their distance apart?",
    "Both gaps count. 3/8 + 3/8 = 3/4."
  ],
  product:[
    "Multiply fractions",
    "“Of” often means multiply. Multiply the numerators and denominators. You can cancel common factors across the product first.",
    "A patch is 9/10 m long and 5/6 m wide. What area does it cover?",
    "9/10 × 5/6 = 45/60. The two lengths produce square metres.",
    "Divide both parts by 15 to get 3/4 m².",
    "After two reductions to 2/3 of the current length, what fraction remains?",
    "2/3 × 2/3 = 4/9. Each reduction uses a new starting length."
  ],
  divideF:[
    "Sharing & grouping",
    "For a ÷ (b/c), multiply a by c/b. A divisor must be non-zero. Ask whether you want the size of each share or the number of groups.",
    "How many cups of size 3/8 L can be filled from 2 1/4 L?",
    "Write 2 1/4 as 9/4. Divide by 3/8 to count groups.",
    "9/4 × 8/3 = 6 cups. Check 6 × 3/8 = 18/8 = 2 1/4.",
    "What happens if the same 2 1/4 L is shared equally among three people?",
    "9/4 ÷ 3 = 9/4 × 1/3 = 3/4 L each."
  ],
  nested:[
    "Part of what remains",
    "Draw a new bar for the remainder. A fraction of what is left applies to that smaller amount. Multiply the fractions kept at each step.",
    "A hiker drinks 1/4 of her water, then 2/5 of the remainder. She has 900 mL left. How much did she start with?",
    "She keeps 3/4, then 3/5 of that. The final fraction is 9/20 of the original.",
    "900 ÷ 9 × 20 = 2,000 mL. Check 2,000 → 1,500 → 900.",
    "What fraction of the original amount did she drink the second time?",
    "2/5 × 3/4 = 3/10. This is 600 mL."
  ],
  inverseF:[
    "Reverse a fraction",
    "If multiplying by a fraction gives an amount, divide by that fraction to work backwards. For a rate, divide the quantity by the time or number of units.",
    "A cyclist travels 7 1/2 km in 3/4 hour. Find the hourly rate.",
    "7 1/2 ÷ 3/4 = 15/2 × 4/3 = 10 km/h.",
    "Check 10 × 3/4 = 7 1/2. The same method finds a width from area ÷ length.",
    "A 3/5 kg bag costs $9. What is the price per kilogram?",
    "$9 ÷ 3/5 = $9 × 5/3 = $15 per kg."
  ],
  place:[
    "Digit value & swaps",
    "A digit one place to the left has ten times the value. Label units, tens, hundreds and thousands before reading or exchanging digits.",
    "How much does 73,246 increase if the hundreds and tens digits swap?",
    "The 2 changes from 200 to 20. The 4 changes from 40 to 400.",
    "Gain 360 and lose 180, a net increase of 180. Check 73,426 − 73,246.",
    "How much more is a 6 worth in the ten-thousands place than in the hundreds place?",
    "60,000 − 600 = 59,400."
  ],
  round:[
    "Rounding boundaries",
    "Find the two nearest multiples of the rounding unit. For positive numbers a halfway value rounds up. For whole-number limits include the lower halfway value and stop just before the upper one.",
    "A two-day crowd rounds to 3,700 to the nearest hundred. At most how many came on day two if 1,680 came on day one?",
    "The whole-number range is 3,650 to 3,749. The next number would round to 3,800.",
    "Maximum on day two = 3,749 − 1,680 = 2,069.",
    "What is the minimum for day two?",
    "3,650 − 1,680 = 1,970."
  ],
  estimate:[
    "Estimating & checking",
    "Round each quantity to the requested place before combining estimates. Record which way each value moved so you can judge the direction of the error.",
    "Estimate 596 + 392 to the nearest hundred for each term.",
    "600 + 400 = 1,000. Both approximations are above the originals.",
    "Correct for 4 and 8 extra to get an exact sum of 988.",
    "How would you estimate 39 × 203 quickly?",
    "40 × 200 = 8,000. One factor rose and one fell, so check before treating this as a bound."
  ],
  pair:[
    "Compensation & columns",
    "Move an amount from one addend to another to make an easy total. For a difference, add the same amount to both numbers. Write ones under ones and exchange ten units for one of the next place.",
    "Work out 4,998 + 3,607, then 6,002 − 2,997.",
    "Transfer 2 to the first addend. 5,000 + 3,605 = 8,605.",
    "For subtraction add 3 to both. 6,005 − 3,000 = 3,005. This avoids trading across zeros.",
    "What number plus 3,806 gives 9,000?",
    "9,000 − 3,806 = 5,194. Add the parts again to check."
  ],
  gaps:[
    "Transfers & differences",
    "Moving items between groups preserves the total. A transfer from the larger to the smaller shrinks the gap twice as fast. Equal additions leave the gap unchanged.",
    "Two jars hold 86 and 48 beads. Move 13 from the first to the second.",
    "Total stays 134. The original gap of 38 shrinks by 2 × 13 = 26.",
    "The new gap is 12. Check 73 − 61 = 12.",
    "How many more beads must move to make both jars equal?",
    "Move half the gap, or 6 beads. Each jar now has 67."
  ],
  totals:[
    "Overlapping totals",
    "Label the parts before adding. When each item appears in exactly two totals, halve their sum. If only one part repeats, remove one copy of that part.",
    "Three parcels weigh 17 kg, 23 kg and 26 kg in pairs. Find the weight of the parcel outside the lightest pair.",
    "17 + 23 + 26 = 66 kg counts each parcel twice. Together they weigh 33 kg.",
    "The parcel left out of the 17 kg pair weighs 33 − 17 = 16 kg.",
    "Two groups of 31 and 26 share 8 members. How many distinct people are there?",
    "31 + 26 − 8 = 49 people."
  ],
  series:[
    "Sequences & cycles",
    "For a list with a constant change, pair first with last. The average of the two ends times the number of terms gives the total. For repeating patterns, count complete cycles and a leftover part.",
    "A runner starts at 14 laps and adds 3 laps daily for 7 days. Find the total.",
    "There are 6 increases. Day 7 is 14 + 6 × 3 = 32 laps.",
    "Average = (14 + 32) ÷ 2 = 23. Total = 23 × 7 = 161 laps.",
    "Instead, repeat 4, 6, 8 laps for 11 days. How many laps?",
    "Three cycles of 18 plus 4 + 6 gives 64 laps."
  ],
  split:[
    "Products & shortcuts",
    "Multiply each part of a split factor, including the tens value. To compare two products with the same factor, take the difference first.",
    "Find 37 × 48, then compare it with 37 × 43.",
    "37 × (50 − 2) = 1,850 − 74 = 1,776.",
    "The gap is 37 × (48 − 43) = 37 × 5 = 185.",
    "If 24 × 61 = 1,464, what is 24 × 63?",
    "Two extra groups of 24 give 1,464 + 48 = 1,512."
  ],
  groups:[
    "Combinations & layers",
    "Multiply independent choices. Count only allowed combinations. For layers, first count items across and down one layer, then multiply by the number of layers.",
    "A lunch has 4 mains, 3 fruits and 2 drinks. One main cannot be paired with one fruit.",
    "4 × 3 × 2 = 24 combinations before restrictions.",
    "The forbidden pair works with both drinks. Remove 2 to get 22.",
    "How many possible return journeys use 5 routes out and a different route back?",
    "For each outward route, 4 choices remain. 5 × 4 = 20."
  ],
  grid:[
    "Growth & grids",
    "Count gaps separately from points. A row of n adjoining squares has n + 1 corner positions along its edge. When lengths scale, multiply the factors for every affected dimension.",
    "A rectangular grid has 7 by 4 square cells. How many corner points are strictly inside the grid?",
    "Eight vertical and five horizontal lines include the two boundaries in each direction.",
    "There are 6 × 3 = 18 inner intersections. All corner points including the boundary total 8 × 5 = 40.",
    "How many separate corners are there on seven unjoined pentagons?",
    "7 × 5 = 35. No corners are shared."
  ],
  division:[
    "Groups & remainders",
    "Dividend = divisor × quotient + remainder. The remainder is smaller than the divisor. Decide whether to count complete groups, report leftovers or include a partial group.",
    "A minibus seats 12. How many buses carry 89 players?",
    "89 = 7 × 12 + 5. Seven buses fill up and five people still need seats.",
    "Book 8 buses. If the question asks for full buses only, the answer is 7.",
    "How many equal pieces and cuts are needed to divide a 72 cm ribbon into 9 cm lengths?",
    "72 ÷ 9 = 8 pieces. A straight ribbon needs 7 cuts, one between each pair."
  ],
  cost:[
    "Packs & prices",
    "Convert money to cents when sharing. Compare unit prices for value, then check how many whole packs are required. Subtract any reserve before sharing.",
    "A scout group needs 44 torches. Packs of 6 cost $15 and packs of 9 cost $23.",
    "Six-packs cost $2.50 per torch, but 8 packs cost $120. Five nine-packs cost $115.",
    "If buying only one pack size, the nine-packs save $5 for this order.",
    "A $160 budget pays the $115 bill. Keep $9 in reserve. What can each of 4 groups use?",
    "($160 − $115 − $9) ÷ 4 = $9 per group."
  ],
  stages:[
    "Several stages",
    "Use one unit throughout. Remove a fixed amount once. For equal groups within groups, multiply the group counts or divide in stages. Reverse both divisions to find the original total.",
    "After 18 books are set aside, 6 schools each share the rest across 4 classes. Each class gets 9 books.",
    "A school gets 4 × 9 = 36 books. Six schools get 216.",
    "Replace the reserve. The original total was 216 + 18 = 234 books.",
    "A machine takes 7 minutes per batch after 12 minutes of setup. How many full batches fit within 90 minutes?",
    "78 minutes remain. 78 = 11 × 7 + 1. Only 11 batches fit."
  ],
  order:[
    "Order of operations",
    "Evaluate brackets and powers first. Multiplication and division have equal priority, so work left to right. Use the same rule for addition and subtraction.",
    "Evaluate 52 − 24 ÷ 3 × 2 + (7 − 5)².",
    "The bracket gives 2, so its square is 4. Then 24 ÷ 3 × 2 = 8 × 2 = 16.",
    "52 − 16 + 4 = 40.",
    "Evaluate 36 ÷ (2 × 3) + 5².",
    "36 ÷ 6 + 25 = 31."
  ],
  odd:[
    "Odd & even",
    "Even numbers form pairs. Odd numbers leave one spare. Two odds add to an even number. Any product containing an even factor is even.",
    "How many odd numbers are there from 18 to 42 inclusive?",
    "Start at 19 and end at 41. Neighbouring odd numbers are two apart.",
    "(41 − 19) ÷ 2 = 11 gaps. Include the first number for 12 odds.",
    "Three consecutive odd numbers sum to 87. Find the smallest.",
    "The middle is their average, 87 ÷ 3 = 29. Step back 2 to get 27."
  ],
  prime:[
    "Prime factors",
    "A prime has exactly two positive factors. One is neither prime nor composite. Divide by primes until you reach 1. Count a repeated prime once when asked for distinct factors.",
    "How many distinct prime factors does 126 have?",
    "126 = 2 × 63 = 2 × 3 × 3 × 7.",
    "The distinct primes are 2, 3 and 7, giving three.",
    "Is 91 prime?",
    "No. 91 = 7 × 13, so it has factors besides 1 and itself."
  ],
  factor:[
    "HCF & LCM",
    "The highest common factor gives the largest equal group size with no leftovers. The lowest common multiple gives the first shared repeat. Use the lower prime powers for HCF and higher powers for LCM.",
    "Compare groups or cycles of 18 and 24.",
    "18 = 2 × 3² and 24 = 2³ × 3. HCF = 2 × 3 = 6.",
    "LCM = 2³ × 3² = 72. Lights flashing every 18 and 24 seconds coincide again after 72 seconds.",
    "How many times do they flash together in five minutes, counting the start?",
    "At 0, 72, 144, 216 and 288 seconds. That is five times."
  ],
  signed:[
    "Negative numbers",
    "On a number line, rising moves right and falling moves left. Subtracting a negative moves right. For equal steps, divide the full distance by the number of intervals.",
    "A scale runs from −14 to 10 in six gaps. Find the fourth mark from the left.",
    "The distance is 10 − (−14) = 24. Each step is 4.",
    "The fourth mark is three steps from the first. −14 + 12 = −2.",
    "After warming by 9° and cooling by 6°, the reading is −4°. What was it initially?",
    "Undo the changes in reverse order. −4 + 6 − 9 = −7°."
  ],
  signs:[
    "Products with signs",
    "Like signs give a positive product or quotient. Unlike signs give a negative result. Apply multiplication before adding or subtracting.",
    "Evaluate (−7) × (−6) − 50.",
    "The two negatives produce a positive product, 42.",
    "42 − 50 = −8. The sign rule applies to the product only.",
    "What is 5 − (−24 ÷ 4)?",
    "The quotient is −6. Subtracting it gives 5 + 6 = 11."
  ],
  binary:[
    "Base two",
    "Binary uses 0 and 1. Starting from the right, double each place value, beginning with 1. Include only places with a 1.",
    "Read 10110 in base ten.",
    "Write 16, 8, 4, 2, 1 above the digits. The 1s select 16, 4 and 2.",
    "16 + 4 + 2 = 22. To reverse, subtract the largest available powers of two from 22.",
    "Append a 1 to the right of 10110. What is its new decimal value?",
    "Every old digit shifts one place, doubling its value. 22 × 2 + 1 = 45."
  ],
  power:[
    "Squares, cubes & roots",
    "A power counts equal factors. The positive square root gives a square’s side from its area. A cube uses three equal factors.",
    "A square of 169 tiles grows by one row and one column to make a larger square. How many tiles are added?",
    "√169 = 13. The new side is 14, so the new total is 14² = 196.",
    "196 − 169 = 27 tiles. The two new edges share their corner.",
    "What is 4³ + 5²?",
    "4 × 4 × 4 + 5 × 5 = 64 + 25 = 89."
  ],
  sequence:[
    "Term numbers",
    "Count the jumps from the first term. A constant increase gives first + (position − 1) × step. For repeated multiplication, count how many times the factor is applied.",
    "A row of seats begins with 17 and grows by 4 per row. How many seats are in row 12?",
    "The first row exists before any increases. There are 11 increases.",
    "17 + 11 × 4 = 61 seats.",
    "A plant has 5 branches. The number triples at each of 3 stages. How many now?",
    "5 × 3³ = 135. Three stages means three multiplications."
  ],
  grow:[
    "Changing jumps",
    "If the difference between terms changes, list the jumps on a second line. Check whether those jumps follow a simpler rule.",
    "Continue 6, 11, 19, 30, 44, … assuming the jumps keep growing by the same amount.",
    "The gaps are 5, 8, 11 and 14. Each increases by 3.",
    "The new gap is 17. The next number is 44 + 17 = 61.",
    "Under the same rule, what follows 61?",
    "The gap grows to 20, so 61 + 20 = 81."
  ],
  solve:[
    "Undo operations",
    "Perform the inverse steps in reverse order. Keep brackets around a grouped quantity. To check, put your answer back through the original steps.",
    "A number is reduced by 7, then multiplied by 6 to make 132.",
    "Undo multiplication first. 132 ÷ 6 = 22.",
    "Undo the reduction. 22 + 7 = 29. Check (29 − 7) × 6 = 132.",
    "A machine instead multiplies by 6 and then subtracts 7 to make 131. What went in?",
    "Add 7 before dividing. 138 ÷ 6 = 23."
  ],
  both:[
    "Balance two rules",
    "An equality stays true when you do the same operation to both sides. Subtract matching groups before dividing.",
    "A bike costs $18 plus $4 per hour. Another costs $7 per hour. When do they cost the same?",
    "Set 18 + 4h = 7h. Remove 4h from both sides to get 18 = 3h.",
    "h = 6 hours. Both plans cost $42 then.",
    "When does 5x + 8 equal 2x + 35?",
    "Remove 2x and 8. Then 3x = 27 and x = 9."
  ],
  balance:[
    "Total & difference",
    "When one part exceeds another by a known amount, remove the extra first. Divide the remainder into equal shares. Put the extra back on the larger share.",
    "Two parcels weigh 95 kg altogether. One is 17 kg heavier.",
    "95 − 17 = 78 kg for two equal shares. Each share is 39 kg.",
    "The heavier parcel weighs 39 + 17 = 56 kg. Check 56 + 39 = 95.",
    "Three boxes weigh 55 kg. Two are equal and the third is 7 kg heavier. Find the heaviest.",
    "(55 − 7) ÷ 3 = 16 kg each before the extra. The third weighs 23 kg."
  ],
  convert:[
    "Fractions ↔ decimals",
    "Count the places after the decimal point. Tenths use 10, hundredths use 100 and thousandths use 1,000. Simplify by dividing both parts by the same factor.",
    "Change 0.375 to a fraction.",
    "0.375 = 375/1,000. Both numbers divide by 125.",
    "375/1,000 = 3/8. Check by dividing 3 by 8.",
    "Is 0.45 equal to 0.045?",
    "No. 45/100 is ten times 45/1,000. A zero before the 4 changes its place."
  ],
  decimal:[
    "Decimal operations",
    "Align decimal points to add or subtract. Pad with trailing zeros. For multiplication, account for all decimal places in the factors and estimate the size of your result.",
    "A roll holds 12 m. Cut off six pieces of 1.35 m. What remains?",
    "Six lots of 135 hundredths make 810 hundredths, or 8.10 m.",
    "12.00 − 8.10 = 3.90 m.",
    "What is 0.4 × 0.35?",
    "Four tenths of 35 hundredths is 140 thousandths, or 0.14."
  ],
  ratio:[
    "Sharing a total",
    "A ratio compares amounts using equal-sized units. Keep the stated order. For a total, add the ratio numbers to count all the units.",
    "Share 144 seedlings between beds A and B in the ratio 5 to 7.",
    "There are 12 parts, each worth 144 ÷ 12 = 12.",
    "A gets 60 and B gets 84. Check 60 + 84 = 144.",
    "What fraction went to B?",
    "B has 7 of the 12 equal parts, so 7/12."
  ],
  gap:[
    "Scaling from a difference",
    "If one share is known, divide by its own ratio number. If a difference is given, divide by the difference between the ratio numbers.",
    "Yellow and blue beads are in the ratio 4 to 9. There are 35 more blue beads.",
    "The gap is 9 − 4 = 5 parts. Each part is 35 ÷ 5 = 7.",
    "There are 28 yellow and 63 blue beads. The total is 91.",
    "If the number of yellow beads doubles while keeping the same ratio, how many blue beads are needed in total?",
    "The same multiplier applies to both shares. 63 × 2 = 126."
  ],
  percent:[
    "Percentages & profit",
    "Percent means per hundred. Multiply the original amount by the rate divided by 100 to find the change. Profit percentage uses cost as its base.",
    "A stall buys a vase for $48 and sells it for $60. What is the profit percentage?",
    "Profit = $60 − $48 = $12. Compare this with the original $48.",
    "12 ÷ 48 × 100 = 25%. The sale price is 125% of cost.",
    "What percentage of a batch is green if green and gold are in the ratio 3 to 5?",
    "Green is 3 of 8 parts. 3 ÷ 8 × 100 = 37.5%."
  ],
  reverse:[
    "Discounts & reverse changes",
    "Keep 100% minus the discount or add a rise to 100%. Multiply by the resulting factor to go forward. Divide to work backwards.",
    "A jacket costs $63 after a 20% discount and a further $9 voucher. Find the original price.",
    "Undo the voucher first. $63 + $9 = $72, which is 80% of the original.",
    "Divide by 0.8 to get $90. Check $90 × 0.8 − $9 = $63.",
    "A fee rises 15% to $92. What was the old fee?",
    "$92 ÷ 1.15 = $80. The increase used the old fee as its base."
  ],
  repeat:[
    "Repeated changes",
    "Each change uses the current amount. Multiply the factors in order. A change in percentage points compares two percentages by subtraction.",
    "An $80 ticket rises by 25% then falls by 25%. Does it return to $80?",
    "The rise gives $80 × 1.25 = $100. The fall takes 25% of $100.",
    "$100 × 0.75 = $75. The new price is $5 lower.",
    "A success rate grows from 40% to 50%. Express the change two ways.",
    "It rose by 10 percentage points. Relative to 40%, the rise was 10 ÷ 40 = 25%."
  ],
  money:[
    "Change & budgets",
    "Convert to cents to avoid rounding partway through. Multiply price by quantity, add any single fee once, then subtract the bill from the budget.",
    "Pay $30 for four notebooks at $3.85 each and one $2.40 pen. Find the change.",
    "4 × 385 + 240 = 1,780 cents.",
    "3,000 − 1,780 = 1,220 cents, or $12.20.",
    "How many extra $2.75 pens could the change buy?",
    "1,220 ÷ 275 = 4 remainder 120. Buy 4 pens and keep $1.20."
  ],
  volume:[
    "Volume & capacity",
    "Volume counts cubic units. Multiply the area of the base by perpendicular height. Use internal dimensions for capacity. Each cubic centimetre holds 1 mL, so 1,000 cm³ holds 1 L.",
    "A tank measures 40 cm by 25 cm by 32 cm inside. It is three quarters full.",
    "Each centimetre of depth holds 40 × 25 = 1,000 cm³. A full tank holds 32 L.",
    "Water depth is 24 cm, so the water occupies 24,000 cm³ or 24 L.",
    "What happens to the water level if 5 L is removed?",
    "Each litre corresponds to 1 cm of depth, so the level drops 5 cm to 19 cm."
  ],
  surface:[
    "Faces & surface area",
    "A closed cuboid has three pairs of equal faces. Draw a net to identify them. For an open box, leave out the missing face.",
    "A box is 8 cm long, 5 cm wide and 3 cm high. Find the closed surface area.",
    "The three different areas are 8 × 5 = 40, 8 × 3 = 24 and 5 × 3 = 15 cm².",
    "Double their sum. 2 × (40 + 24 + 15) = 158 cm².",
    "Remove the lid. What area remains?",
    "The lid is 40 cm². Subtract once to get 118 cm²."
  ],
  slice:[
    "Views & sections",
    "A top view uses width and depth. A front view uses width and height. A slice parallel to the base of a rectangular prism has the same shape and area as the base.",
    "A block is 6 cubes wide, 4 deep and 3 high. Find its front view and horizontal cross-section areas.",
    "The front shows 6 × 3 = 18 unit squares. The horizontal slice cuts across 6 × 4 = 24.",
    "The solid has three layers of 24, or 72 cubes. Removing 5 cubes leaves 67.",
    "How many unit squares are visible in an end view of the original block?",
    "Depth × height = 4 × 3 = 12. A view shows the outline, not every hidden cube."
  ],
  paint:[
    "Painted cubes",
    "Separate corners, edge interiors, face interiors and the hidden core. With n small cubes along an edge, removing the two ends leaves n − 2 positions.",
    "A 5 by 5 by 5 cube is painted outside. Count the small cubes by painted faces.",
    "Three faces at 8 corners. Two faces on 12 × 3 = 36 edge pieces.",
    "One face on 6 × 3² = 54 pieces. No paint on 3³ = 27 pieces. Check 8 + 36 + 54 + 27 = 125.",
    "A painted block is 7 by 5 by 4 cubes. How many cubes have no paint?",
    "Remove one layer from each side. 5 × 3 × 2 = 30 hidden cubes."
  ],
  move:[
    "Coordinates & slides",
    "Read (x, y) across first and then vertically. Right and up are positive. Translation moves every point by the same amounts.",
    "Start at (−4, 6), go 7 places right and 9 down.",
    "The horizontal value becomes −4 + 7 = 3.",
    "The vertical value becomes 6 − 9 = −3. Finish at (3, −3).",
    "What move takes you back?",
    "Move 7 left and 9 up. Reverse the signs of both changes."
  ],
  mirror:[
    "Reflection",
    "A mirror line sits halfway between a point and its image. For x = a the new x is 2a − x. The y value stays fixed. Reflecting in the y-axis means a = 0.",
    "A point is reflected in x = 4, then moved 3 units up to (9, 8). Find its start.",
    "Undo the vertical move first to reach (9, 5). This is 5 units right of the mirror.",
    "The original was 5 units left, at (−1, 5). Check that the x-values average 4.",
    "Reflect (−1, 5) across the x-axis.",
    "Keep x and reverse y to get (−1, −5)."
  ],
  rotate:[
    "Rotation",
    "For a quarter turn about the origin, swap coordinates. Anticlockwise gives (−y, x) and clockwise gives (y, −x). A half turn reverses both signs.",
    "Rotate (3, −7) through 90° anticlockwise about (0, 0).",
    "The original point is right of and below the origin. A quarter turn anticlockwise moves it into the upper right.",
    "Apply (−y, x) to get (7, 3).",
    "Turn that result another 90° anticlockwise.",
    "It lands at (−3, 7), exactly a half turn from the start."
  ],
  units:[
    "Converting units",
    "1 km = 1,000 m. 1 m = 100 cm. 1 cm = 10 mm. 1 kg = 1,000 g. 1 L = 1,000 mL. Use one common unit before combining or comparing.",
    "A 2.4 m cord and a 75 cm cord are tied with a 12 cm overlap. Find the joined length.",
    "2.4 m = 240 cm. Adding both gives 315 cm, but the join is counted twice.",
    "315 − 12 = 303 cm = 3.03 m.",
    "How many 250 g packs can be made from 3 kg and 750 g?",
    "3,750 g ÷ 250 g = 15 packs."
  ],
  areaUnits:[
    "Square & cubic units",
    "A length conversion applies to each dimension. Since 1 m is 100 cm, a square metre contains 100 × 100 square centimetres. A cubic metre has three factors of 100.",
    "Convert 2.5 m² to cm².",
    "Visualise a grid of 100 rows of 100 small squares in each square metre.",
    "2.5 × 10,000 = 25,000 cm².",
    "How many litres fill 0.3 m³?",
    "1 m³ = 1,000,000 cm³ = 1,000 L. So 0.3 m³ holds 300 L."
  ],
  time:[
    "Hours & minutes",
    "A clock carries at 60 minutes. Convert to minutes or count forward to the next hour. Include stops when asked for the whole duration.",
    "A workshop starts at 11:48 am. Two 47-minute sessions have a 16-minute break between them.",
    "2 × 47 + 16 = 110 minutes. The first 12 minutes reach noon.",
    "98 minutes after noon is 1:38 pm. Check that the break appears once.",
    "How long is it from 10:45 pm to 1:20 am the next day?",
    "75 minutes to midnight plus 80 more gives 155 minutes, or 2 h 35 min."
  ],
  schedule:[
    "Timetables & deadlines",
    "Subtract the travel time from the deadline. Then find the latest scheduled departure at or before that time. Convert all times to the same clock format.",
    "A bus leaves at 8:07 am and every 15 minutes. The trip takes 28 minutes. Arrive by 9:15 am.",
    "Latest possible departure is 8:47. Actual departures are 8:07, 8:22, 8:37 and 8:52.",
    "Choose 8:37. Arrival is 9:05, with 10 minutes to spare.",
    "What happens if the 8:37 bus is missed?",
    "The next arrives at 9:20, five minutes late."
  ],
  calendar:[
    "Repeating events",
    "Count the first event only once. The nth event comes after n − 1 intervals. To count events up to a date, count complete gaps and include the start.",
    "A club meets every 6 days starting on 4 March. How many meetings occur in March?",
    "The available span is 31 − 4 = 27 days. Four full intervals fit.",
    "Count the start as well. The five dates are 4, 10, 16, 22 and 28 March.",
    "When is the seventh meeting?",
    "Six intervals add 36 days to 4 March. March has 31 days, so the date is 9 April."
  ],
  rate:[
    "Distance & rates",
    "A rate gives an amount per unit. Distance = speed × time. Divide distance by time for speed, or by speed for time. Match the time unit to the rate.",
    "A coach travels at 72 km/h for 1 h 25 min. Find the distance.",
    "One hour gives 72 km. Each minute gives 72 ÷ 60 = 1.2 km.",
    "The next 25 minutes give 30 km. Total = 102 km.",
    "At the same speed, how long does 54 km take?",
    "54 ÷ 72 = 3/4 hour, or 45 minutes."
  ],
  average:[
    "Average speed & stops",
    "Use total distance divided by total elapsed time. Include stops for a whole-trip average. If a moving speed is given, subtract stops before calculating distance.",
    "A cyclist travels 18 km in 1 hour, rests 15 minutes and travels 12 km in 45 minutes.",
    "Total distance = 30 km. Total time = 120 minutes, or 2 hours.",
    "Overall average = 30 ÷ 2 = 15 km/h. The two legs have different durations.",
    "How far would a bus go at 48 km/h on a 2-hour trip with a 15-minute stop?",
    "Moving time = 1.75 h. Distance = 48 × 1.75 = 84 km."
  ],
  work:[
    "Combined rates",
    "Add rates when people or machines work together on the same job. If working times differ, calculate each contribution separately before combining.",
    "Two taps deliver 9 and 6 litres per minute. Both run for 4 minutes, then the slower tap runs alone for 3 minutes.",
    "Together they supply 15 × 4 = 60 L. The slower tap adds 6 × 3 = 18 L.",
    "The total is 78 L. Check by adding 9 × 4 and 6 × 7.",
    "How long would both take to supply 105 litres?",
    "105 ÷ 15 = 7 minutes."
  ],
  map:[
    "Scale in both directions",
    "A scale compares map length to real length in the same units. Multiply for the real distance. Divide for the map distance. Add all legs of a route.",
    "A map has scale 1 to 25,000. A path runs 3.6 cm north and 2.4 cm east. How long is the route?",
    "1 cm represents 25,000 cm = 250 m. The drawn route measures 6 cm.",
    "6 × 250 = 1,500 m = 1.5 km. This is distance along the path.",
    "How long is a 2.25 km route on the same map?",
    "2,250 m ÷ 250 m per cm = 9 cm."
  ],
  graph:[
    "Graph scales & tables",
    "Read the key, labels and units first. Check where the axis starts. Multiply by the scale before finding a difference. In a price table multiply each quantity by its own unit price.",
    "Each symbol stands for 8 tickets. Hall A has 6½ symbols and Hall B has 4.",
    "The half symbol is 4 tickets. Hall A has 52 and Hall B has 32.",
    "The difference is 20 tickets. Check 2½ symbols × 8.",
    "If Hall A tickets are $5 and Hall B tickets $7, what are total sales?",
    "52 × $5 + 32 × $7 = $484."
  ],
  charts:[
    "Compare groups",
    "Use matching periods and units. For total change, combine each group’s results first. For a fair comparison of groups of different sizes, consider rates or averages.",
    "East collected 48 and 31 cans on two days. West collected 36 and 49. Which led overall?",
    "East total = 79. West total = 85.",
    "West led by 6. Its second-day lead of 18 outweighed its first-day deficit of 12.",
    "The East team had one fewer collector, with 4 instead of 5. Which collected more per person?",
    "East averaged 79 ÷ 4 = 19.75 cans. West averaged 85 ÷ 5 = 17. East led per person."
  ],
  mean:[
    "Means & totals",
    "Mean = total ÷ number of values. Multiply a mean by its count to recover the total. To combine groups, combine totals and counts before dividing.",
    "Four rounds average 18 points. The scores are 15, 17, 23 and one missing value.",
    "The total is 4 × 18 = 72. Known scores total 55.",
    "The missing score is 72 − 55 = 17.",
    "A further two rounds average 24. Find the new overall mean.",
    "(72 + 2 × 24) ÷ 6 = 20. The original groups had different sizes."
  ],
  correct:[
    "Correcting a mean",
    "Recover the reported total, remove the wrong entry and insert the right one. Use the new count only if an extra observation is added.",
    "Five rounds average 32. A score of 24 should have been 34. What score in round six would give a mean of 35?",
    "Corrected total = 5 × 32 − 24 + 34 = 170.",
    "Target total = 6 × 35 = 210. The missing score is 40.",
    "How much did the correction alone raise the five-round mean?",
    "A total increase of 10 over five rounds raises the mean by 2."
  ],
  chance:[
    "Chance & complements",
    "For equally likely outcomes, divide the number that suit the event by the total possible. The probability of the opposite event is 1 minus the original probability.",
    "A fair spinner has 12 equal sections, including 5 blue and 3 green. Find the chance of neither colour.",
    "There are 12 − 5 − 3 = 4 other sections.",
    "Probability = 4/12 = 1/3. An experiment can differ from this prediction.",
    "In 90 trials there were 27 other-colour results. What was the observed frequency as a fraction?",
    "27/90 = 3/10. That is an estimate from these trials."
  ],
  draws:[
    "Successive draws",
    "Multiply the chance of the first event by the chance of the second after the first. With replacement the bag resets. Without replacement update both the total and the relevant colour count.",
    "A bag holds 4 white and 5 black stones. Find the chance of two white draws without replacement.",
    "First chance = 4/9. After a white stone is kept out, 3 of 8 are white.",
    "4/9 × 3/8 = 1/6. With replacement it would be 4/9 × 4/9 = 16/81.",
    "Remove one black stone before drawing two whites without replacement. What is the new chance?",
    "Now there are 4 white among 8. Multiply 4/8 × 3/7 = 3/14."
  ],
  venn:[
    "Venn diagrams",
    "Start with the overlap. Each group total includes the overlap. The union counts people in at least one group once. Put people in neither group outside both circles.",
    "Of 45 pupils, 26 swim, 23 run and 8 do neither. How many do both?",
    "At least one = 45 − 8 = 37. The two totals count 26 + 23 = 49 memberships.",
    "Both = 49 − 37 = 12. Swimming only = 14. Running only = 11.",
    "How many do exactly one activity?",
    "14 + 11 = 25. Check 25 + 12 + 8 = 45."
  ],
  exact:[
    "Exact fractions",
    "Some angle answers are not whole numbers. Keep a division as a fraction and simplify before rounding. Use a mixed number to check the size of an improper fraction.",
    "A circular design has 14 equal sectors. What is the exact angle at the centre of each?",
    "360° ÷ 14 = (360/14)°. Both 360 and 14 divide by 2.",
    "The exact answer is (180/7)° or 25 5/7°. Multiplying by 14 returns 360°.",
    "Seven equal angles share a straight turn. How much is each?",
    "Each measures (180/7)°. A fraction in a choice can represent a number of degrees."
  ],
  signedF:[
    "Opposites & reciprocals",
    "Opposite numbers add to zero. Reciprocals multiply to one. For a product of two fractions, count the negative signs, then multiply and simplify.",
    "Compare 3/5 times its opposite with 3/5 times its reciprocal.",
    "The opposite is −3/5, giving −9/25. Exactly one factor is negative.",
    "The reciprocal is 5/3, giving 15/15 = 1. Zero has no reciprocal.",
    "What is −4/7 × (−7/4)?",
    "Two negatives give a positive product. The magnitudes cancel to give 1."
  ],
  fracLength:[
    "Lengths & perimeters",
    "For equal sides multiply one length by the number of sides. Divide the perimeter to recover one side. Use the same units throughout.",
    "A square trim uses 3 1/2 metres of ribbon. How long is each side?",
    "Write the perimeter as 7/2 m. There are four equal sides.",
    "7/2 ÷ 4 = 7/8 m per side. Check 4 × 7/8 = 3 1/2.",
    "One side of a regular pentagon measures 3/10 m. What is its perimeter?",
    "5 × 3/10 = 15/10 = 1 1/2 m."
  ],
  scaleUp:[
    "Scaling & products",
    "A square grows in two directions. The difference of two squares can be found by multiplying the difference of the sides by their sum.",
    "How much larger is the area of a square of side 31 cm than one of side 29 cm?",
    "The area difference is 31² − 29². Rearrange the extra border as two strips.",
    "(31 − 29) × (31 + 29) = 2 × 60 = 120 cm².",
    "Use the same idea to find 39 × 41.",
    "(40 − 1) × (40 + 1) = 40² − 1² = 1,599."
  ],
  turnCount:[
    "Repeated turns",
    "For identical turns in the same direction, multiply the size of one turn by the number of turns. For a final direction, remove complete turns of 360°. For total movement, keep them.",
    "A rover starts facing north and makes seven 90° clockwise turns. How far does it turn and where does it face?",
    "The total movement is 7 × 90° = 630°. Subtract one full turn to get a net turn of 270° clockwise.",
    "Count three quarter turns from north through east and south to west. Another 90° clockwise would bring it back to north.",
    "A cog makes 11 equal turns of 45°. Find its total movement and the shortest turn back.",
    "11 × 45° = 495°. The extra turn beyond 360° is 135°. Turn back 135° in the opposite direction."
  ],
  columns:[
    "Trading across zeros",
    "Line up digits of equal value. When a place is too small to subtract from, exchange one unit from the next available place for ten smaller units. In addition, carry each group of ten to the next column.",
    "How much further is 8.04 km than 3.68 km?",
    "Trade 1 whole for 10 tenths, then trade one tenth for 10 hundredths. Now 8.04 is 7 wholes, 9 tenths and 14 hundredths.",
    "Subtract by place. 14 − 8 = 6 hundredths, 9 − 6 = 3 tenths and 7 − 3 = 4 wholes. The gap is 4.36 km.",
    "Check by adding the distances 4.36 km and 3.68 km. What gets carried?",
    "6 + 8 makes 14 hundredths. Carry 1 tenth. Now 3 + 6 + 1 makes 10 tenths. Carry 1 whole to get 8.04 km."
  ],
  offset:[
    "Repeated errors",
    "A fixed error on every item changes a total by the error times the number of items. A single fee for the whole order is counted once.",
    "Each of 16 parcels was recorded 35 g too heavy. The recorded mass was 8 kg. Find the true mass.",
    "The excess is 16 × 35 g = 560 g. Convert 8 kg to 8,000 g.",
    "Subtract the excess. 8,000 − 560 = 7,440 g, or 7.44 kg.",
    "A bill of $87 includes an extra $2 on each of 9 items and one incorrect $5 delivery fee. What should it be?",
    "Remove 9 × $2 and one $5 fee. The correct total is $87 − $18 − $5 = $64."
  ],
  plansCost:[
    "Compare two plans",
    "Separate the starting cost from the cost per use. For a fixed number of uses, work out each total. To find when they match, compare the starting gap with the saving per use.",
    "Pool A charges $18 plus $4 a visit. Pool B charges $6 a visit. Which costs less for 11 visits?",
    "A costs $18 + 11 × $4 = $62. B costs 11 × $6 = $66.",
    "A saves $4 at 11 visits. For very few visits the entry fee makes A more expensive.",
    "How many visits make both totals equal?",
    "A starts $18 higher and saves $2 per visit. After 18 ÷ 2 = 9 visits both cost $54."
  ],
  fractionGap:[
    "Compare shares",
    "For fractions of the same whole, subtract the fractions before multiplying by the total. When the wholes differ, find each amount separately.",
    "A store sold 5/12 of its 288 notebooks on Monday and 1/4 of the original stock on Tuesday. How many more sold on Monday?",
    "Both shares use 288. The gap is 5/12 − 3/12 = 2/12 = 1/6.",
    "One sixth of 288 is 48. Check 120 − 72 = 48.",
    "Suppose Tuesday’s sales were 1/4 of the remaining stock instead. What would the gap be?",
    "After Monday 168 remain. One quarter is 42. The gap is 120 − 42 = 78."
  ],
  bulk:[
    "Offers & free items",
    "Count how many complete groups qualify. Check whether the group size includes the free item, and whether the total given is items bought or items received.",
    "At a sale, buy 4 pencils and get a fifth free. A school needs exactly 38 pencils. How many does it pay for?",
    "A complete group gives 5 pencils, so 38 gives 7 groups and 3 singles.",
    "Pay for 7 × 4 + 3 = 31 pencils. The 7 free pencils bring the total to 38.",
    "How many pencils arrive if the school pays for 38 instead?",
    "38 ÷ 4 gives 9 qualifying groups and 2 singles. Add 9 free pencils to get 47."
  ],
  longDiv:[
    "Division by parts",
    "Split a large dividend into easy multiples of the divisor. Add the partial quotients. To divide by a decimal, multiply both numbers by the same power of ten until the divisor is whole.",
    "How many 1.6 m lengths fit into 187.2 m?",
    "Multiply both numbers by 10. Now divide 1,872 by 16. First take 100 groups, using 1,600.",
    "272 remain. Take another 10 groups and then 7 groups. Total = 117. Check 117 × 1.6 = 187.2.",
    "What if the roll has only 186 m?",
    "1,860 = 116 × 16 + 4. Cut 116 full lengths. The 4 extra tenths leave 0.4 m."
  ],
  longMul:[
    "Long multiplication",
    "Split the second number into ones, tens and hundreds. Multiply by each place value, then add the partial products. For decimals, put the decimal point back using the combined number of decimal places.",
    "A shop orders 36 lamps at $24.75 each. Find the total.",
    "Use cents. 2,475 × 6 = 14,850 and 2,475 × 30 = 74,250. The tens row is ten times the product by 3.",
    "Add to get 89,100 cents, or $891. Check against 36 × $25 = $900.",
    "What is 3.6 × 2.475?",
    "36 × 2,475 = 89,100. Four decimal places give 8.9100, or 8.91."
  ],
  cancel:[
    "Cancelling factors",
    "Write whole numbers over 1. In a product, divide a numerator and a denominator by the same non-zero factor to simplify. Only factors can cancel.",
    "Six identical pitchers hold 7/9 litre each. How much do they hold altogether?",
    "Write 6/1 × 7/9. Divide 6 and 9 by 3 to get 2/1 × 7/3.",
    "The product is 14/3 litres, or 4 2/3 litres. It is less than 6 litres as expected.",
    "A recipe uses 1 1/5 cups per batch. How much for 2 1/2 batches?",
    "6/5 × 5/2 = 6/2 = 3 cups. Both factors of 5 cancel."
  ]
};

export const plans={
  angles:"types right line cross point triangle exterior quad polygon regular ratioAngles squareAngles turn turnCount clockAngles parallel exact",
  geometry:"turn turnCount point clockAngles types right line cross triangle exterior quad polygon regular ratioAngles squareAngles parallel exact",
  perimeterarea:"boundary rect equalP baseHeight composite border resize circle areaUnits",
  sel_perimeter_area:"composite border baseHeight rect boundary equalP resize circle areaUnits",
  sel_geometry:"triangle exterior quad polygon regular types right line cross point ratioAngles squareAngles turn turnCount clockAngles parallel exact boundary rect equalP baseHeight composite border resize circle areaUnits",
  fractions:"parts mixed compare spacing mid unit sum regroup missingF combineF product divideF nested cancel inverseF",
  sel_fraction_sense:"compare parts mixed mid spacing unit nested",
  sel_fraction_addsub:"sum regroup missingF combineF overlapF fracLength spacing nested fractionGap compare mixed",
  sel_fraction_multdiv:"product divideF inverseF nested unit signedF fracLength cancel mixed",
  sel_unit_fractions:"unit parts sum spacing nested",
  sel_rational_numbers:"spacing signed mid compare nested",
  sel_density_fractions:"mid spacing compare nested",
  sel_fractions_decimals:"convert decimal compare spacing nested",
  fractiondecimal:"convert parts compare decimal nested",
  decimals:"decimal convert money cost columns longMul longDiv",
  sel_decimals:"convert decimal money cost columns longMul longDiv",
  numeration:"place round estimate",
  sel_number:"place round cost",
  rounding:"round estimate place",
  sel_estimation:"estimate round pair columns",
  evenodd:"odd series",
  factors:"factor prime",
  sel_factors:"prime factor",
  integers:"signed signs",
  sel_integers:"signs signed",
  sel_number_enrichment:"binary place power",
  powers:"power order grid",
  sel_exponents_order:"order power split",
  ratio:"ratio gap reverse",
  sel_fraction:"ratio gap unit nested reverse inverseF product",
  percentage:"percent reverse repeat",
  sel_percent:"reverse percent repeat",
  sel_percent_patterns:"repeat reverse percent",
  ratiopercent:"percent ratio gap reverse",
  sel_ratio_percent:"gap reverse percent ratio repeat nested",
  money:"money cost reverse plansCost bulk",
  patterns:"sequence grow both",
  sel_patterns:"grow sequence power both",
  algebra:"solve both balance",
  equations:"solve balance both",
  sel_algebra:"both solve balance sequence grow",
  coordinates:"move mirror rotate",
  symmetry:"mirror rotate move",
  volume:"volume surface slice paint",
  sel_volume3d:"slice volume surface paint",
  sel_solid_views:"slice paint surface volume",
  sel_spatial:"rotate slice move mirror paint surface",
  measurement:"units areaUnits average",
  sel_measure:"volume units areaUnits average time",
  sel_measure_time:"units time schedule areaUnits calendar",
  elapsed:"time schedule calendar",
  sel_time:"calendar schedule time",
  rate:"rate average work",
  sel_rate:"average rate work",
  scale:"map move mirror",
  sel_coords_scale:"move map mirror",
  graphs:"graph charts mean correct",
  sel_data:"mean graph charts correct",
  sel_comparative_graphs:"charts graph correct mean",
  mean:"mean correct",
  probability:"chance draws",
  sel_probability:"draws chance",
  data:"graph mean chance correct draws",
  sel_prob_stats:"chance mean draws correct",
  sel_logic_venn:"venn totals",
  wordproblems:"division balance nested cost",
  sel_multistep:"cost division average balance money plansCost bulk",
  sel_problem_solving:"nested unit division balance average cost plansCost",
  sel_addition_advanced:"columns estimate decimal series pair totals gaps balance mean time work percent money units boundary groups graph venn",
  sel_subtraction_advanced:"columns offset plansCost fractionGap schedule decimal split boundary gaps pair signed money time units balance ratio mean correct composite nested cost totals",
  sel_multiplication_advanced:"longMul plansCost graph division split groups grid scaleUp resize work rate power percent repeat decimal money surface volume product cost",
  sel_multiplication:"longMul plansCost graph division split groups grid scaleUp resize work rate power percent repeat decimal money surface volume product cost order",
  sel_division_advanced:"longDiv bulk inverseF calendar stages division cost rate units ratio gap rect boundary mean map unit time",
  sel_division:"longDiv bulk inverseF calendar stages division cost rate units ratio gap rect boundary mean map unit time order",
  number:"order pair split division columns estimate decimal series totals gaps balance mean time work percent money units boundary groups graph venn offset plansCost fractionGap schedule signed ratio correct composite nested cost longMul grid scaleUp resize rate power repeat surface volume product longDiv bulk inverseF calendar stages gap rect map unit",
  operations:"order pair split division columns estimate decimal series totals gaps balance mean time work percent money units boundary groups graph venn offset plansCost fractionGap schedule signed ratio correct composite nested cost longMul grid scaleUp resize rate power repeat surface volume product longDiv bulk inverseF calendar stages gap rect map unit"
};
