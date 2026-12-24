# -*- coding: utf-8 -*-
# Dr. Mostafa Saad's two diplomas on CSkilled, as real topics (read from the course pages on 24 Dec 2026):
#   1. C++ and OOP diploma, from lecture 10 (where Omar is)   2. Data Structures and Algorithms with C++ diploma
# The plan gives the courses a daily block of hours, not a lesson a day. Each topic gets an AVERAGE number of
# hours here, and build.py turns that into average days with the daily hours of that week.
#
# How the hours are estimated (an average, not a promise):
#   lecture      = video length x 1.75  (pausing, writing every example, notes)
#   Q&A lecture  = video length x 1.0   (watching only)
#   homework     = minutes per challenge by level (below) x 1.2 (reading the solutions you missed)
#   project      = hours listed on the topic
#   x            = extra factor for topics that need time to sink in (recursion, pointers, DP, graphs)
# Video lengths were sampled, not all measured: C++ lectures 13 and 16 = 2 h 25; DSA lecture 12 = 2 h 05;
# DSA lectures 39 and 40 = 1 h 25. The other algorithm lectures are assumed to be 1 h 45.
import dsa as OLD

C, D = 'https://cskilled.mykajabi.com/products/c', 'https://cskilled.mykajabi.com/products/c-5'
LEVEL_MIN = dict(E=25, EM=35, M=50, MH=70, H=90)
LEC_H = dict(cpp=2.4, ds=2.1, algo=1.75, dp=1.4)
WATCH = 1.75

_URL = {}
for _w in OLD.W:
    for _d in _w['days']:
        for _lb, _u in _d[2]:
            _URL.setdefault(_lb.replace('كورس C++ (مصطفى سعد): ', '').replace('كورس DSA (مصطفى سعد): ', ''), _u)
def U(key):
    """Link of a lesson already known from dsa.py, by its label there. None when it is not known."""
    return _URL.get(key)
def cat(course, cid): return f'{course}/categories/{cid}' if cid else course

def L(title, key=None, qa=False): return dict(kind='qa' if qa else 'lec', t=title, u=U(key or title))
def H(title, n, level, key=None, guess=False): return dict(kind='hw', t=title, n=n, level=level, u=U(key) if key else None, guess=guess)
def P(title, hours, key=None): return dict(kind='proj', t=title, h=hours, u=U(key) if key else None)

TOPICS = [
 # ---------------- C++ and OOP diploma, from lecture 10 ----------------
 dict(c='cpp', name='2D Arrays', url=cat(C, '2158512769'), items=[
   L('10 2D Arrays Practice'), L('10 NEW 2D array Problem Solving'),
   H('MultiArrHW 1: 3 easy challenges', 3, 'E', 'MultiArrHW 1'), H('MultiArrHW 2: 4 medium to hard challenges', 4, 'MH', 'MultiArrHW 2'),
   P('MultiArrHW 3: Tic tac toe', 2, 'MultiArrHW 3 Tic tac toe')]),
 dict(c='cpp', name='Functions', url=cat(C, '2158512769'), items=[
   L('11 Functions'), L('12 Q&A', qa=True), H('Functions Homework', 5, 'EM', 'Functions Homework', guess=True)]),
 dict(c='cpp', name='Recursion', url=cat(C, '2158512769'), x=1.3, items=[
   L('13 Pass by Reference - Recursive functions', '13 Pass by Reference - Recursive'),
   H('RecHW 1', 5, 'EM', 'RecHW 1', guess=True), H('RecHW 2: 9 challenges', 9, 'MH', 'RecHW 2')]),
 dict(c='cpp', name='Project 1: Hospital System', url=cat(C, '2160624628'), items=[P('Hospital System Project', 6, 'Hospital System Project')]),
 dict(c='cpp', name='Struct and Templates', url=cat(C, '2158512802'), items=[
   L('14 Struct'), L('15 Initialization Templates'), H('Structures Homework: 2 challenges', 2, 'M', 'Structures Homework')]),
 dict(c='cpp', name='STL and Files', url=cat(C, '2158512802'), items=[
   L('16 STL1 - Up to For-loop range', '16 STL1'), L('17 STL2'), L('18 STL 3 Practice - Files'), H('STL Homework: 7 challenges', 7, 'M', 'STL Homework')]),
 dict(c='cpp', name='Project 2: Library System', url=cat(C, '2160635887'), items=[P('Library Project', 8, 'Library Project')]),
 dict(c='cpp', name='Pointers and Memory', url=cat(C, '2158512802'), x=1.2, items=[
   L('19 Pointers 1'), L('20 Pointers 2'), L('21 Stack & Heap - Header Files - Fundamentals', '21 Stack & Heap')]),
 dict(c='cpp', name='Exceptions and Compiler Fundamentals', url=cat(C, '2158512802'), items=[
   L('22 Exception Handling - Some fundamentals', '22 Exception Handling'), L('23 Fundamentals - Compiler - Conditional Debug', '23 Fundamentals - Compiler')]),
 dict(c='cpp', name='OOP: Classes and UML', url=cat(C, '2158512878'), items=[
   L('24 OOP - Intro'), L('25 OOP - Classes'), L('26 UML Diagrams OOP Practice', '26 UML Diagrams'), L('27 Q&A - general - problem solving', '27 Q&A', qa=True)]),
 dict(c='cpp', name='OOP: Inheritance and Polymorphism', url=cat(C, '2158512878'), items=[
   L('28 OOP - Inheritance'), L('29 OOP Polymorphism 1', '29 Polymorphism 1'), L('30 OOP Polymorphism 2: Company Payroll Example', '30 Payroll Example'),
   L('31 OOP Polymorphism: Devices Example', '31 Devices Example'), H('Inheritance homework (from the Python course)', 3, 'M', guess=True)]),
 dict(c='cpp', name='OOP: Big Picture and Operator Overloading', url=cat(C, '2158512878'), items=[
   L('32 OOP Big Picture'), L('33 Operator Overloading')]),
 dict(c='cpp', name='Project 3: Book Reader', url=cat(C, '2158512878'), items=[P('34 Book Reader Project', 14, '34 Book Reader Project')]),
 # ---------------- Data Structures and Algorithms diploma ----------------
 dict(c='ds', name='Review and Vector', url=cat(D, '2158512776'), items=[
   L('01 Welcome - QA', qa=True), L('02 Basics: Structure, Classes and Pointers Review', '02 Review'), L('03 DS Intro - Vector 1', '03 DS Intro - Vector1'),
   L('04 Vector 2'), H('Vector Homework: 5 medium challenges', 5, 'M', 'Vector Homework')]),
 dict(c='ds', name='Complexity', url=cat(D, '2158512804'), x=1.1, items=[L('04 Complexity 1'), L('05 Complexity 2', '05 Complexity')]),
 dict(c='ds', name='Singly Linked List', url=cat(D, '2158512879'), items=[
   L('06 Singly Linked List 1', '06 SLL 1'), L('07 Singly Linked List 2', '07 SLL 2'),
   H('SLL Homework 1: 6 easy challenges', 6, 'E', 'SLL HW 1'), H('SLL Homework 2: 5 easy to medium challenges', 5, 'EM', 'SLL HW 2'),
   H('SLL Homework 3: 6 medium challenges', 6, 'M'), H('SLL Homework 4: 5 medium to hard challenges', 5, 'MH', 'SLL HW 4')]),
 dict(c='ds', name='Doubly Linked List', url=cat(D, '2158514178'), items=[
   L('08 Doubly Linked List'), H('DLL Homework 1: 4 easy to medium challenges', 4, 'EM', 'DLL HW 1'), H('DLL Homework 2: 4 medium to hard challenges', 4, 'MH', 'DLL HW 2')]),
 dict(c='ds', name='Stack', url=cat(D, '2158514182'), items=[
   L('09 Stack 1'), L('10 Stack 2'), H('Stack Homework 1: 6 easy to medium challenges', 6, 'EM', 'Stk HW 1'),
   H('Stack Homework 3: 3 medium challenges', 3, 'M'), H('Stack Homework 2: 5 medium to hard challenges', 5, 'MH', 'Stk HW 2')]),
 dict(c='ds', name='Queue', url=cat(D, '2158514192'), items=[
   L('11 Queue'), H('Queue Homework 1: 2 easy challenges', 2, 'E', 'Queue HW 1'), H('Queue Homework 2: 2 medium challenges', 2, 'M', 'Queue HW 2'),
   H('Queue Homework 3: 2 hard challenges', 2, 'H')]),
 dict(c='ds', name='Binary Tree', url=cat(D, '2158514260'), items=[
   L('12 Binary Tree 1'), L('13 Binary Tree 2'), L('14 Binary Tree 3', '14 Binary tree'), L('15 Problem Solving: Is Full, Is Perfect, Diameter', '15 Is Full - Diameter'),
   L('16 Diameter Code - Level Order Traversal', '16 Level Order Traversal'), L('17 Unique Representation'),
   H('BT Homework 1: 6 easy challenges', 6, 'E', 'BT HW 1'), H('BT Homework 3: 3 medium challenges', 3, 'M'), H('BT Homework 2: 3 medium to hard challenges', 3, 'MH', 'BT HW 2')]),
 dict(c='ds', name='Binary Search Tree', url=cat(D, '2158514246'), items=[
   L('18 BST Intro'), L('19 BST Successor - Deletion', '19 BST Successor'), L('20 BST Deletion'),
   H('BST Homework 1: 2 easy challenges', 2, 'E', 'BST HW 1'), H('BST Homework 2: 3 medium challenges', 3, 'M', 'BST HW 2'), H('BST Homework 3: 3 medium challenges', 3, 'M')]),
 dict(c='ds', name='Heap', url=cat(D, '2158521493'), items=[
   L('21 Heap'), H('Heap Homework 1: 5 easy to medium challenges', 5, 'EM', 'Heap HW 1'), H('Heap Homework 2: 4 medium to hard challenges', 4, 'MH', 'Heap HW 2')]),
 dict(c='ds', name='Trie', url=cat(D, '2158521495'), items=[
   L('22 Trie - UVA problem', '22 Trie'), H('Trie Homework 1: 5 easy to medium challenges', 5, 'EM', 'Trie HW 1'),
   H('Trie Homework 2: 3 medium challenges', 3, 'M', 'Trie HW 2'), H('Trie Homework 3: 2 hard challenges', 2, 'H')]),
 dict(c='ds', name='AVL Tree', url=cat(D, None), x=1.2, items=[L('23 AVL'), H('AVL Homework 1: 3 medium to hard challenges', 3, 'MH')]),
 dict(c='ds', name='Hash Tables', url=cat(D, '2160023508'), items=[
   L('24 HashTable 1'), L('25 HashTable 2'), H('Hash Homework 1: 3 medium challenges', 3, 'M', 'Hash HW 1'), H('Hash Homework 2: 5 medium challenges', 5, 'M')]),
 dict(c='algo', name='Sorting', url=cat(D, '2158521499'), items=[L('26 Sorting 1'), L('26 Sorting 2'), L('27 Sorting 3 - problem solving', '27 Sorting 3')]),
 dict(c='algo', name='Binary Search', url=cat(D, '2158521500'), items=[
   L('28 Binary Search 1'), L('29 Binary Search 2'), L('30 Binary Search 3: real values - Intro to graph'),
   H('Binary Search Homework 1: 4 medium challenges', 4, 'M', 'BS HW 1'), H('Binary Search Homework 2: 3 medium challenges', 3, 'M'),
   H('Binary Search Homework 3: 2 hard challenges', 2, 'H'), H('Binary Search Homework 4: 3 medium challenges', 3, 'M')]),
 dict(c='algo', name='Graphs 1: DFS, BFS and Topological Sort', url=cat(D, '2158521506'), x=1.15, items=[
   L('31 Graph Representation - DFS', '31 Graph Repr - DFS'), L('32 DFS on Matrix'), L('33 DFS Reduction - Edge Classification'), L('34 DFS Reduction'),
   L('35 BFS'), L('36 BFS'), L('37 Topo Sort 1'), L('38 Topo Sort 2'),
   H('Graph Representation Homework 1: 3 easy challenges', 3, 'E'), H('Graph Representation Homework 2: 5 medium challenges', 5, 'M'),
   H('DFS Homework 1: 3 easy problems', 3, 'E', 'DFS HW 1'), H('DFS Homework 2: 4 medium problems', 4, 'M'), H('DFS Homework 4: 4 hard problems', 4, 'H'),
   H('BFS Homework 1: 3 easy problems', 3, 'E', 'BFS HW 1'), H('BFS Homework 2: 3 medium problems', 3, 'M'), H('BFS Homework 3: 3 medium problems', 3, 'M'),
   H('BFS Homework 4: 3 medium to hard challenges', 3, 'MH'), H('BFS Homework 5: 2 hard challenges', 2, 'H')]),
 dict(c='dp', name='Dynamic Programming', url=cat(D, '2158521513'), x=1.3, items=[
   L('39 DP Intro - Knapsack intro', '39 DP Intro'), L('40 Knapsack 2'), L('41 LIS'), L('42 LCS'), L('43 Pick Or Leave Solving'),
   L('44 Brute-forcing edit distance'), L('45 Integer break'), L('46 DP Ranges'), L('47 DP Ranges Solving'), L('48 DP Counting'), L('49 DP on Grid'),
   L('50 Build Output'), L('51 Tabulation 2'),
   H('DP pick or leave Homework 1: 3 medium challenges', 3, 'M'), H('DP pick or leave Homework 2: 3 medium to hard challenges', 3, 'MH'),
   H('DP enumerating the choices Homework: 2 easy to medium challenges', 2, 'EM'),
   H('DP ranges Homework 1: 3 medium challenges', 3, 'M'), H('DP ranges Homework 2: 2 hard challenges', 2, 'H'),
   H('DP counting Homework: 4 medium challenges', 4, 'M'), H('DP on grid Homework: 4 medium to hard challenges', 4, 'MH'),
   H('Building DP output Homework: 3 medium challenges', 3, 'M'), H('DP tabulation Homework: 4 easy to medium challenges', 4, 'EM')]),
 dict(c='algo', name='Backtracking', url=cat(D, '2158521515'), x=1.15, items=[L('50 Backtracking 1'), L('51 Backtracking 2')]),
 dict(c='algo', name='Divide and Conquer', url=cat(D, '2158521534'), items=[L('52 Merge and Quick Sort'), L('53 Complexity')]),
 dict(c='algo', name='Graphs 2: Shortest Paths and MST', url=cat(D, None), x=1.15, items=[
   L('53 Graph - Floyd'), L('54 Graph - Bellman-Ford'), L('55 Graph - Dijkstra 1'), L('56 Graph - Dijkstra 2 - Node split'),
   L('57 Graph - MST - Prim'), L('58 Graph - MST - Kruskal')]),
]

def hours(t):
    """Average hours for a topic."""
    h = 0.0
    for it in t['items']:
        if it['kind'] == 'lec': h += LEC_H[t['c']] * WATCH
        elif it['kind'] == 'qa': h += LEC_H[t['c']]
        elif it['kind'] == 'hw': h += it['n'] * LEVEL_MIN[it['level']] / 60 * 1.2
        else: h += it['h']
    return h * t.get('x', 1.0)
