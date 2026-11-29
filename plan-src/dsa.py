# -*- coding: utf-8 -*-
# DSA hour: Dr. Mostafa Saad's courses on CSkilled, in order, from where Omar is now
# (C++ diploma, lesson 10), then the DSA-with-C++ diploma. Each day = one course step
# + an optional extra problem (LeetCode / Codeforces).
CPP = 'https://cskilled.mykajabi.com/products/c/categories/'
DSA = 'https://cskilled.mykajabi.com/products/c-5/categories/'
CN, DN = 'كورس ++C (مصطفى سعد)', 'كورس DSA (مصطفى سعد)'
def c(path): return CPP + path
def d(path): return DSA + path
def LC(n, slug): return (n, 'https://leetcode.com/problems/' + slug + '/')
def CF(name, cid, idx): return (name + ' (Codeforces)', f'https://codeforces.com/problemset/problem/{cid}/{idx}')

# Each day: (short title, description, [(label, url)...] course links, extra problem)
W = []
W.append(dict(topic='++C: مراجعة Arrays + 2D Arrays', days=[
 ('مراجعة Arrays سريعة', 'مراجعة سريعة في يوم واحد: 1D Arrays، وChar Arrays، ومقدمة الـ2D. عدّي على الدروس بسرعة وركّز على اللي ناسيه.',
   [(CN+': 07 1D Arrays', c('2158512769/posts/2191175216')), ('08 Char Array Intro', c('2158512769/posts/2191175215')), ('09 2D Array Intro', c('2158512769/posts/2191175214'))], LC('Running Sum of 1d Array','running-sum-of-1d-array')),
 ('10 2D Arrays Practice (1)', 'ابدأ درس 10 من حيث وقفت. اكتب الكود معاه، متتفرجش بس.',
   [(CN+': 10 2D Arrays Practice', c('2158512769/posts/2191175213'))], LC('Matrix Diagonal Sum','matrix-diagonal-sum')),
 ('10 2D Arrays Practice (2)', 'كمّل درس 10، وبعده جلسة حل مسايل الـ2D.',
   [(CN+': 10 2D Arrays Practice', c('2158512769/posts/2191175213')), ('10 NEW 2D array Problem Solving', c('2158512769/posts/2191175206'))], LC('Transpose Matrix','transpose-matrix')),
 ('واجب MultiArr 1', 'حل الـ3 مسايل لوحدك الأول، وبعدها شوف الحل.',
   [(CN+': MultiArrHW 1', c('2160482267/posts/2199141054')), ('الحل', c('2160482267/posts/2199141059'))], LC('Richest Customer Wealth','richest-customer-wealth')),
 ('واجب MultiArr 2', '4 مسايل Medium لـ Hard. خد وقتك، ولو وقفت أكتر من 20 د في مسألة شوف الحل.',
   [(CN+': MultiArrHW 2', c('2160482267/posts/2199141061')), ('الحل 1', c('2160482267/posts/2199141064')), ('الحل 2', c('2160482267/posts/2199141091'))], LC('Rotate Image','rotate-image')),
 ('واجب Tic tac toe', 'اعمل لعبة Tic tac toe بالـ2D array، وبعدها قارن بالحل.',
   [(CN+': MultiArrHW 3 Tic tac toe', c('2160482267/posts/2199141097')), ('الحل', c('2160482267/posts/2199141099'))], LC('Find Winner on a Tic Tac Toe Game','find-winner-on-a-tic-tac-toe-game')),
]))
W.append(dict(topic='++C: Functions + Recursion', days=[
 ('11 Functions (1)', 'أول نص درس الـFunctions.', [(CN+': 11 Functions', c('2158512769/posts/2191175212'))], LC('Fizz Buzz','fizz-buzz')),
 ('11 Functions (2)', 'كمّل درس الـFunctions.', [(CN+': 11 Functions', c('2158512769/posts/2191175212'))], LC('Subtract the Product and Sum of Digits','subtract-the-product-and-sum-of-digits-of-an-integer')),
 ('واجب Functions', 'حل الواجب لوحدك، وبعدها الحل.', [(CN+': Functions Homework', c('2160573853/posts/2199506845')), ('الحل', c('2160573853/posts/2199506850'))], LC('Count Odd Numbers in an Interval','count-odd-numbers-in-an-interval-range')),
 ('12 Q&A', 'أسئلة وإجابات. ركّز على الأسئلة اللي شبه اللي وقفتك.', [(CN+': 12 Q&A', c('2158512769/posts/2191175211'))], LC('Fibonacci Number','fibonacci-number')),
 ('13 Pass by Reference + Recursion (1)', 'أول نص الدرس: pass by reference وبداية الـrecursion.', [(CN+': 13 Pass by Reference - Recursive', c('2158512769/posts/2191175210'))], LC('Power of Two','power-of-two')),
 ('13 Recursion (2) + واجب 1', 'كمّل الدرس، وحل واجب الـrecursion الأول.', [(CN+': 13 Recursive functions', c('2158512769/posts/2191175210')), ('RecHW 1', c('2160573855/posts/2199506872')), ('الحل', c('2160573855/posts/2199506929'))], LC('Reverse String','reverse-string')),
]))
W.append(dict(topic='++C: Recursion + مشروع + Struct', days=[
 ('واجب Recursion 2', '9 مسايل. حل اللي تقدر عليه النهارده.', [(CN+': RecHW 2', c('2160573855/posts/2199506931'))], CF('Watermelon', 4, 'A')),
 ('حلول Recursion 2', 'شوف حلول اللي ما قدرتش عليه بس.', [(CN+': RecHW 2 حل 1', c('2160573855/posts/2199506936')), ('حل 2-4', c('2160573855/posts/2199506941')), ('حل 5-6', c('2160573855/posts/2199506943')), ('حل 7', c('2160573855/posts/2199506946')), ('حل 8', c('2160573855/posts/2199506963')), ('حل 9', c('2160573855/posts/2199506964'))], CF('Way Too Long Words', 71, 'A')),
 ('مشروع Hospital System', 'المشروع الأول: حاول تعمله لوحدك.', [(CN+': Hospital System Project', c('2160624628/posts/2199721258'))], CF('Team', 231, 'A')),
 ('حل Hospital System', 'قارن حلك بالحل.', [(CN+': Hospital System Solution', c('2160624628/posts/2199721292'))], CF('Bit++', 282, 'A')),
 ('14 Struct', 'الـStructures.', [(CN+': 14 Struct', c('2158512802/posts/2191175346'))], CF('Domino piling', 50, 'A')),
 ('واجب Struct', 'مسألتين، وبعدها الحل.', [(CN+': Structures Homework', c('2160624639/posts/2199721295')), ('الحل', c('2160624639/posts/2199721310'))], CF('Beautiful Matrix', 263, 'A')),
]))
W.append(dict(topic='++C: Templates + STL', days=[
 ('15 Initialization + Templates', '', [(CN+': 15 Initialization Templates', c('2158512802/posts/2191175345'))], LC('Two Sum','two-sum')),
 ('16 STL 1', 'vector وstring وfor-range.', [(CN+': 16 STL1', c('2158512802/posts/2191175344'))], LC('Contains Duplicate','contains-duplicate')),
 ('17 STL 2', 'set وmap وstack وqueue.', [(CN+': 17 STL2', c('2158512802/posts/2191175343'))], LC('Valid Anagram','valid-anagram')),
 ('18 STL 3 + Files', '', [(CN+': 18 STL 3 Practice - Files', c('2158512802/posts/2191175341'))], LC('Valid Parentheses','valid-parentheses')),
 ('واجب STL', '7 مسايل. حل اللي تقدر عليه.', [(CN+': STL Homework', c('2160636458/posts/2199770315'))], LC('Group Anagrams','group-anagrams')),
 ('حلول STL', '', [(CN+': STL حل 1-3', c('2160636458/posts/2199770324')), ('حل 4-5', c('2160636458/posts/2199770327')), ('حل 6-7', c('2160636458/posts/2199770329'))], LC('Top K Frequent Elements','top-k-frequent-elements')),
]))
W.append(dict(topic='++C: مشروع Library + Pointers', days=[
 ('مشروع Library', 'المشروع التاني: حاول تعمله لوحدك.', [(CN+': Library Project', c('2160635887/posts/2199767491')), ('Demo', c('2160635887/posts/2199767502'))], CF('Stones on the Table', 266, 'A')),
 ('حل Library', '', [(CN+': Library Solution', c('2160635887/posts/2199767506'))], CF('Helpful Maths', 339, 'A')),
 ('19 Pointers 1', '', [(CN+': 19 Pointers 1', c('2158512802/posts/2191175340'))], CF('Word Capitalization', 281, 'A')),
 ('20 Pointers 2', '', [(CN+': 20 Pointers 2', c('2158512802/posts/2191175337'))], CF('Petya and Strings', 112, 'A')),
 ('21 Stack & Heap + Header Files', '', [(CN+': 21 Stack & Heap', c('2158512802/posts/2191175339'))], CF('Boy or Girl', 236, 'A')),
 ('22 Exception Handling', '', [(CN+': 22 Exception Handling', c('2158512802/posts/2191175338'))], CF('Anton and Danik', 734, 'A')),
]))
W.append(dict(topic='++C: OOP (1)', days=[
 ('23 Compiler + Debug', '', [(CN+': 23 Fundamentals - Compiler', c('2158512802/posts/2191175336'))], LC('Min Stack','min-stack')),
 ('24 OOP Intro', '', [(CN+': 24 OOP - Intro', c('2158512878/posts/2191175649'))], LC('Design Parking System','design-parking-system')),
 ('25 OOP Classes', '', [(CN+': 25 OOP - Classes', c('2158512878/posts/2191175651'))], LC('Implement Queue using Stacks','implement-queue-using-stacks')),
 ('26 UML + OOP Practice', '', [(CN+': 26 UML Diagrams', c('2158512878/posts/2191175647'))], LC('Design HashSet','design-hashset')),
 ('27 Q&A + Problem solving', '', [(CN+': 27 Q&A', c('2158512878/posts/2191175639'))], LC('Design HashMap','design-hashmap')),
 ('28 Inheritance', '', [(CN+': 28 OOP - Inheritance', c('2158512878/posts/2191175640'))], LC('Implement Stack using Queues','implement-stack-using-queues')),
]))
W.append(dict(topic='++C: OOP (2) + Book Reader', days=[
 ('29 Polymorphism 1', '', [(CN+': 29 Polymorphism 1', c('2158512878/posts/2191175646'))], LC('Design Browser History','design-browser-history')),
 ('30 Polymorphism: Payroll', '', [(CN+': 30 Payroll Example', c('2158512878/posts/2191175645'))], LC('Simple Bank System','simple-bank-system')),
 ('31 Polymorphism: Devices', '', [(CN+': 31 Devices Example', c('2158512878/posts/2191175644'))], LC('Design an Ordered Stream','design-an-ordered-stream')),
 ('32 OOP Big Picture', '', [(CN+': 32 OOP Big Picture', c('2158512878/posts/2191175643'))], LC('Seat Reservation Manager','seat-reservation-manager')),
 ('33 Operator Overloading', '', [(CN+': 33 Operator Overloading', c('2158512878/posts/2191175642'))], LC('Design Linked List','design-linked-list')),
 ('34 Book Reader Project', 'ابدأ المشروع لوحدك.', [(CN+': 34 Book Reader Project', c('2158512878/posts/2191176196'))], None),
]))
W.append(dict(topic='آخر ++C + بداية DSA: Vector', days=[
 ('Book Reader (كمّل)', 'خلّص المشروع، وبعدها شوف فيديوهات الحل لو محتاج.', [(CN+': 34 Book Reader Project', c('2158512878/posts/2191176196')), ('حلول المشروع', c('2158521448/posts/2191177428'))], None),
 ('مراجعة + Vector 1', 'أول كورس الـDSA: مراجعة Struct وClasses وPointers، وبعدها مقدمة الـData Structures.', [(DN+': 02 Review', d('2158512776/posts/2191175242')), ('03 DS Intro - Vector1', d('2158512776/posts/2191175328'))], LC('Concatenation of Array','concatenation-of-array')),
 ('Vector 2', '', [(DN+': 04 Vector 2', d('2158512799/posts/2191175327'))], LC('Shuffle the Array','shuffle-the-array')),
 ('واجب Vector', '5 مسايل Medium. حل لوحدك الأول.', [(DN+': Vector Homework', d('2160029616/posts/2197229059'))], LC('Move Zeroes','move-zeroes')),
 ('حلول Vector', '', [(DN+': حل 1', d('2160029616/posts/2197229044')), ('حل 2', d('2160029616/posts/2197229048')), ('حل 3', d('2160029616/posts/2197229051')), ('حل 4', d('2160029616/posts/2197229052')), ('حل 5', d('2160029616/posts/2197229053'))], LC('Rotate Array','rotate-array')),
 ('مراجعة الأسبوع', 'أعد حل أصعب مسألتين وقفوك في الأسبوعين اللي فاتوا من غير ما تبص.', [], LC('Merge Sorted Array','merge-sorted-array')),
]))
W.append(dict(topic='DSA: Complexity + Singly Linked List', days=[
 ('Complexity 1', 'Big-O.', [(DN+': 04 Complexity 1', d('2158512804/posts/2191175353'))], LC('Running Sum of 1d Array','running-sum-of-1d-array')),
 ('Complexity 2', '', [(DN+': 05 Complexity', d('2158512804/posts/2191175352'))], LC('Contains Duplicate','contains-duplicate')),
 ('Singly Linked List 1', '', [(DN+': 06 SLL 1', d('2158512879/posts/2191175650'))], LC('Reverse Linked List','reverse-linked-list')),
 ('Singly Linked List 2', '', [(DN+': 07 SLL 2', d('2158512879/posts/2191175648'))], LC('Middle of the Linked List','middle-of-the-linked-list')),
 ('واجب SLL 1', '6 مسايل Easy، وبعدها الحلول.', [(DN+': SLL HW 1', d('2160029655/posts/2197234521')), ('الحلول', d('2160029655/posts/2197234524'))], LC('Remove Linked List Elements','remove-linked-list-elements')),
 ('واجب SLL 2', '5 مسايل Easy لـ Medium، وبعدها الحلول.', [(DN+': SLL HW 2', d('2160031133/posts/2197234596')), ('الحلول', d('2160031133/posts/2197234591'))], LC('Merge Two Sorted Lists','merge-two-sorted-lists')),
]))
W.append(dict(topic='DSA: Linked List (2) + Doubly', days=[
 ('واجب SLL 3', '6 مسايل Medium: swap وrotate وremove duplicates.', [(DN+': SLL HW 3 حل swap', d('2160031139/posts/2197234668')), ('rotate', d('2160031139/posts/2197234669'))], LC('Swap Nodes in Pairs','swap-nodes-in-pairs')),
 ('واجب SLL 4', 'Medium لـ Hard.', [(DN+': SLL HW 4', d('2160031152/posts/2197234731')), ('الحلول', d('2160031152/posts/2197234732'))], LC('Odd Even Linked List','odd-even-linked-list')),
 ('Doubly Linked List', '', [(DN+': 08 Doubly Linked List', d('2158514178/posts/2191180373'))], LC('Design Linked List','design-linked-list')),
 ('واجب DLL 1', '', [(DN+': DLL HW 1', d('2160031187/posts/2197234931')), ('الحلول', d('2160031187/posts/2197234932'))], LC('Palindrome Linked List','palindrome-linked-list')),
 ('واجب DLL 2', '', [(DN+': DLL HW 2', d('2160031190/posts/2197235002')), ('الحلول', d('2160031190/posts/2197235003'))], LC('Remove Nth Node From End of List','remove-nth-node-from-end-of-list')),
 ('مناقشة الواجبات (اختياري)', 'من الـLive: مناقشة واجبات الـLinked List. أو كمّل أي واجب فاضل.', [(DN+': Live HW discussion', d('2160031173/posts/2197234888'))], LC('Reorder List','reorder-list')),
]))
W.append(dict(topic='DSA: Stack + Queue', days=[
 ('Stack 1', '', [(DN+': 09 Stack 1', d('2158514182/posts/2191180389'))], LC('Valid Parentheses','valid-parentheses')),
 ('Stack 2', '', [(DN+': 10 Stack 2', d('2158514182/posts/2191180387'))], LC('Baseball Game','baseball-game')),
 ('واجب Stack 1', '6 مسايل، وبعدها الحلول.', [(DN+': Stk HW 1', d('2160036861/posts/2197254811')), ('الحلول', d('2160036861/posts/2197254813'))], LC('Score of Parentheses','score-of-parentheses')),
 ('واجب Stack 2', 'asteroid وnext greater وغيرهم.', [(DN+': Stk HW 2', d('2160037240/posts/2197255494')), ('الحلول', d('2160037240/posts/2197255491'))], LC('Asteroid Collision','asteroid-collision')),
 ('Queue', '', [(DN+': 11 Queue', d('2158514192/posts/2191180427'))], LC('Implement Stack using Queues','implement-stack-using-queues')),
 ('واجب Queue', '', [(DN+': Queue HW 1', d('2160037826/posts/2197255950')), ('Queue HW 2', d('2160037839/posts/2197255971'))], LC('Design Circular Deque','design-circular-deque')),
]))
W.append(dict(topic='DSA: Binary Tree', days=[
 ('Binary Tree 1', '', [(DN+': 12 Binary Tree 1', d('2158514260/posts/2191180627'))], LC('Maximum Depth of Binary Tree','maximum-depth-of-binary-tree')),
 ('Binary Tree 2', '', [(DN+': 13 Binary Tree 2', d('2158514260/posts/2191180626'))], LC('Path Sum','path-sum')),
 ('Binary Tree 3 + Problem solving', '', [(DN+': 14 Binary tree', d('2158514260/posts/2191180622')), ('15 Is Full - Diameter', d('2158514260/posts/2191180625'))], LC('Sum of Left Leaves','sum-of-left-leaves')),
 ('Diameter + Level Order', '', [(DN+': 16 Level Order Traversal', d('2158514260/posts/2191180624'))], LC('Binary Tree Level Order Traversal','binary-tree-level-order-traversal')),
 ('واجب BT 1', '6 مسايل Easy.', [(DN+': BT HW 1', d('2160038557/posts/2197256949'))], LC('Cousins in Binary Tree','cousins-in-binary-tree')),
 ('واجب BT 2', '', [(DN+': BT HW 2', d('2160038580/posts/2197256968'))], LC('Diameter of Binary Tree','diameter-of-binary-tree')),
]))
W.append(dict(topic='DSA: BST + Heap', days=[
 ('BST Intro', '', [(DN+': 18 BST Intro', d('2158514246/posts/2191180599'))], LC('Search in a Binary Search Tree','search-in-a-binary-search-tree')),
 ('BST Successor + Deletion', '', [(DN+': 19 BST Successor', d('2158514246/posts/2191180598')), ('20 BST Deletion', d('2158514246/posts/2191180596'))], LC('Delete Node in a BST','delete-node-in-a-bst')),
 ('واجب BST', '', [(DN+': BST HW 1', d('2160038828/posts/2197257126')), ('BST HW 2', d('2160038829/posts/2197257140'))], LC('Validate Binary Search Tree','validate-binary-search-tree')),
 ('Heap', '', [(DN+': 21 Heap', d('2158521493/posts/2191211930'))], LC('Kth Largest Element in a Stream','kth-largest-element-in-a-stream')),
 ('واجب Heap 1', '', [(DN+': Heap HW 1', d('2160038863/posts/2197257234'))], LC('Last Stone Weight','last-stone-weight')),
 ('واجب Heap 2', '', [(DN+': Heap HW 2', d('2160038864/posts/2197257261'))], LC('Kth Largest Element in an Array','kth-largest-element-in-an-array')),
]))
W.append(dict(topic='DSA: Trie + Hash Tables', days=[
 ('Trie', '', [(DN+': 22 Trie', d('2158521495/posts/2191211939'))], LC('Implement Trie','implement-trie-prefix-tree')),
 ('واجب Trie 1', '', [(DN+': Trie HW 1', d('2160038886/posts/2197257322'))], LC('Longest Word in Dictionary','longest-word-in-dictionary')),
 ('واجب Trie 2', 'autocomplete.', [(DN+': Trie HW 2', d('2160038886/posts/2197257316'))], LC('Search Suggestions System','search-suggestions-system')),
 ('HashTable 1', '', [(DN+': 24 HashTable 1', d('2160023508/posts/2197205487'))], LC('Design HashMap','design-hashmap')),
 ('HashTable 2', '', [(DN+': 25 HashTable 2', d('2160023508/posts/2197205559'))], LC('Group Anagrams','group-anagrams')),
 ('واجب Hash', '', [(DN+': Hash HW 1', d('2160038980/posts/2197257845'))], LC('Longest Consecutive Sequence','longest-consecutive-sequence')),
]))
W.append(dict(topic='DSA: Sorting + Binary Search', days=[
 ('Sorting 1', '', [(DN+': 26 Sorting 1', d('2158521499/posts/2191211972'))], LC('Sort an Array','sort-an-array')),
 ('Sorting 2', '', [(DN+': 26 Sorting 2', d('2158521499/posts/2191211971'))], LC('Sort Colors','sort-colors')),
 ('Sorting 3: Problem solving', '', [(DN+': 27 Sorting 3', d('2158521499/posts/2191211970'))], LC('Merge Intervals','merge-intervals')),
 ('Binary Search 1', '', [(DN+': 28 Binary Search 1', d('2158521500/posts/2191211994'))], LC('Binary Search','binary-search')),
 ('Binary Search 2', '', [(DN+': 29 Binary Search 2', d('2158521500/posts/2191211993'))], LC('Search Insert Position','search-insert-position')),
 ('واجب Binary Search', '', [(DN+': BS HW 1', d('2160038992/posts/2197257893'))], LC('Find Right Interval','find-right-interval')),
]))
W.append(dict(topic='DSA: Graphs (DFS + BFS)', days=[
 ('Graph Representation + DFS', '', [(DN+': 31 Graph Repr - DFS', d('2158521506/posts/2191212035'))], LC('Find if Path Exists in Graph','find-if-path-exists-in-graph')),
 ('DFS on Matrix', '', [(DN+': 32 DFS on Matrix', d('2158521506/posts/2191212034'))], LC('Number of Islands','number-of-islands')),
 ('BFS 1', '', [(DN+': 35 BFS', d('2158521506/posts/2191212030'))], LC('Flood Fill','flood-fill')),
 ('BFS 2', '', [(DN+': 36 BFS', d('2158521506/posts/2191212031'))], LC('Rotting Oranges','rotting-oranges')),
 ('Topological Sort', '', [(DN+': 37 Topo Sort 1', d('2158521506/posts/2191212029'))], LC('Course Schedule','course-schedule')),
 ('واجب DFS + BFS', '', [(DN+': DFS HW 1', d('2160039075/posts/2197258340')), ('BFS HW 1', d('2160039076/posts/2197258356'))], LC('Max Area of Island','max-area-of-island')),
]))
W.append(dict(topic='DSA: Dynamic Programming + Backtracking', days=[
 ('DP Intro + Knapsack', '', [(DN+': 39 DP Intro', d('2158521513/posts/2191212095'))], LC('Climbing Stairs','climbing-stairs')),
 ('Knapsack 2', '', [(DN+': 40 Knapsack 2', d('2158521513/posts/2191212094'))], LC('House Robber','house-robber')),
 ('LIS', '', [(DN+': 41 LIS', d('2158521513/posts/2191212093'))], LC('Longest Increasing Subsequence','longest-increasing-subsequence')),
 ('LCS', '', [(DN+': 42 LCS', d('2158521513/posts/2191212083'))], LC('Longest Common Subsequence','longest-common-subsequence')),
 ('Backtracking 1', '', [(DN+': 50 Backtracking 1', d('2158521515/posts/2191212112'))], LC('Subsets','subsets')),
 ('Backtracking 2', '', [(DN+': 51 Backtracking 2', d('2158521515/posts/2191212111'))], LC('Permutations','permutations')),
]))
W.append(dict(topic='DSA: Merge/Quick Sort + مسايل مختلطة', days=[
 ('Merge Sort + Quick Sort', '', [(DN+': 52 Merge and Quick Sort', d('2158521534/posts/2191212174'))], LC('Sort List','sort-list')),
 ('DP: Pick or Leave', '', [(DN+': 43 Pick Or Leave Solving', d('2158521513/posts/2191212092'))], LC('Coin Change','coin-change')),
 ('مسايل مختلطة (1)', '45 د لمسألتين Medium كأنه انترفيو، واشرح بصوتك بالإنجليزي.', [], LC('Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters')),
 ('مسايل مختلطة (2)', '45 د لمسألتين Medium.', [], LC('Search in Rotated Sorted Array','search-in-rotated-sorted-array')),
 ('مسايل مختلطة (3)', '45 د لمسألتين Medium.', [], LC('Product of Array Except Self','product-of-array-except-self')),
 ('اللي جاي بعد الخطة', 'حل مسألة، واكتب خطة باقي كورس الـDSA بعد الخطة: AVL، وGraph الجزء التاني (Dijkstra وMST)، وباقي الـDP.', [], LC('Merge k Sorted Lists','merge-k-sorted-lists')),
]))
assert len(W) == 18 and all(len(w['days']) == 6 for w in W)
