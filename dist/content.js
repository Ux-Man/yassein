const units = [
{title:'Divisibility, Factors & Multiples',icon:'÷',color:'#4361ee',pages:'16–51',lessons:[
['Divisibility','Divisible means division leaves no remainder.','By 2: last digit even. By 3: digit sum divisible by 3. By 4: last two digits divisible by 4. By 5: ends in 0 or 5. By 6: divisible by both 2 and 3. By 9: digit sum divisible by 9. By 10: ends in 0.','234 is divisible by 6: it is even, and its digit sum 9 is divisible by 3.'],
['Prime factorization','A prime has exactly two positive factors: 1 and itself. 1 is neither prime nor composite.','Split factors until every factor is prime. Use exponents for repeated prime factors.','60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5.'],
['Greatest common factor','GCF is the greatest positive factor shared by the numbers.','List common factors or multiply common prime factors at their lowest powers. Factor sums using the distributive property.','GCF(18, 24) = 6. So 18 + 24 = 6(3 + 4).'],
['Least common multiple','LCM is the smallest positive multiple shared by the numbers.','List multiples or take all prime factors at their highest powers. Use LCM for repeating events.','Multiples of 4: 4, 8, 12… Multiples of 6: 6, 12… LCM = 12.']
]},
{title:'Rational Numbers',icon:'±',color:'#008b78',pages:'52–91',lessons:[
['Number lines','Values increase to the right. Negative numbers are less than zero.','Use signed numbers for temperature, height and money. Zero is neither positive nor negative.','−2 > −5 because −2 lies farther right. −5°C is colder than −2°C.'],
['Rational numbers & models','A rational number is a/b, where a and b are integers and b is not zero.','Integers, fractions and terminating or repeating decimals are rational. Opposites lie equally far from zero on different sides.','−0.75 = −3/4. Its opposite is 3/4.'],
['Comparing & ordering','Convert fractions to a common denominator or decimals.','Among negative numbers, the number closer to zero is greater. Compare signs first.','−3/4 = −0.75 and −1/2 = −0.5. Therefore −3/4 < −1/2.'],
['Absolute value','Absolute value is distance from zero.','Distance is never negative. Opposite numbers have the same absolute value.','|−8| = 8 and |8| = 8, but −8 < 8.']
]},
{title:'Algebraic Expressions',icon:'x²',color:'#9a4bc4',pages:'92–133',lessons:[
['Creating & analyzing expressions','An expression combines numbers, variables and operations without an equals sign.','Terms are separated by addition or subtraction. A coefficient multiplies a variable. A constant has no variable.','In 5x + 7, the terms are 5x and 7; coefficient 5; constant 7.'],
['Writing expressions','Translate words into operations. A variable represents an unknown or changing number.','Five more than x: x + 5. Five less than x: x − 5. Three times x: 3x.','Four notebooks costing p pounds each and a 6-pound pen cost 4p + 6.'],
['Exponents & operation order','An exponent counts how many times to use the base as a factor.','Parentheses, exponents, multiplication/division left to right, then addition/subtraction left to right.','3² + 2 × 4 = 9 + 8 = 17. 3² means 3 × 3.'],
['Evaluating expressions','Substitute the given value for every variable.','Use parentheses for substitution and follow operation order. 4x means 4 × x.','For x = 3: 2x² + 1 = 2 × 9 + 1 = 19.'],
['Equivalent expressions','Equivalent expressions give equal values for every allowed variable value.','Distribute multiplication and combine like terms with matching variable parts.','3(x + 4) = 3x + 12. Also 2x + 5x + 1 = 7x + 1.']
]},
{title:'Equations & Inequalities',icon:'=',color:'#da6b22',pages:'134–155',lessons:[
['Solving equations','An equation says two expressions are equal. A solution makes it true.','Use inverse operations on both sides. Check by substitution.','x + 7 = 19. Subtract 7 from both sides: x = 12. Check: 12 + 7 = 19.'],
['Multiplication & division equations','Undo multiplication with division, and division with multiplication.','Apply the same operation to both sides. Translate word problems into equations.','4x = 28 gives x = 7. x/3 = 5 gives x = 15.'],
['Exploring inequalities','Inequalities use <, >, ≤ or ≥ and may have many solutions.','At least means ≥; at most means ≤. Open circles exclude endpoints; filled circles include them.','A rider must be at least 12: a ≥ 12. Age 12 is included.'],
['Solving inequalities','Isolate the variable to describe all solutions.','Adding or subtracting the same number keeps the direction. Multiplying or dividing by a negative reverses it.','x + 4 < 10 gives x < 6. Open circle at 6; shade left.']
]},
{title:'Dependent & Independent Variables',icon:'↗',color:'#197ca5',pages:'156–173',lessons:[
['Inputs & outputs','The independent variable is the input. The dependent variable responds to it.','Ask which quantity is chosen and which is calculated. Include units.','Tickets cost 8 pounds each: c = 8n. Count n is independent; cost c is dependent.'],
['Rules & tables','An equation describes how an input determines an output.','Substitute every input into the rule. Check that the same rule works for all rows.','y = 3x + 2: inputs 0, 1, 2 give outputs 2, 5, 8.'],
['Analyzing relationships','A constant rate means a fixed output change for each one-unit input increase.','For y = kx, y/x = k when x is not zero. This graph passes through the origin.','d = 5t gives a speed of 5 km/h. At t = 3 hours, d = 15 km.'],
['Graphing relationships','An ordered pair (x, y) gives horizontal input and vertical output.','Label axes and use even scales. Connect points only when intermediate values make sense.','For y = 2x, plot (0, 0), (1, 2), (2, 4). (3, 6) also satisfies the rule.']
]}
];
const bank=[];
function q(u,text,options,answer,explain){bank.push({u,text,options,answer,explain,id:bank.length})}
