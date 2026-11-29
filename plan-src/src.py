# -*- coding: utf-8 -*-
# Source-link helpers (all courses the user has)
def SC(i, a, b=None):   # Scrimba Fullstack Path lesson range
    return ('Scrimba Fullstack', f'https://scrimba.com/fullstack-path-c0fullstack/~{i}', f'من «{a}»' + (f' لحد «{b}»' if b else ''))
def SAI(i, a, b=None):  # Scrimba AI Engineer Path
    return ('Scrimba AI Engineer', f'https://scrimba.com/ai-engineer-path-c02v/~{i}', f'من «{a}»' + (f' لحد «{b}»' if b else ''))
def UM(lec, sec, t):    # Maximilian NodeJS
    return (f'Maximilian (Node) قسم {sec}', f'https://www.udemy.com/course/nodejs-the-complete-guide/learn/lecture/{lec}', t)
def UA(lec, sec, t):    # Angela Yu bootcamp
    return (f'Angela Yu قسم {sec}', f'https://www.udemy.com/course/the-complete-web-development-bootcamp/learn/lecture/{lec}', t)
def UY(lec, sec, t):    # يحيى العربي React 19
    return (f'يحيى العربي React 19 قسم {sec}', f'https://www.udemy.com/course/reactjs-19-the-complete-guide-for-beginners/learn/lecture/{lec}', t)
def UN(lec, sec, t):    # Next.js course
    return (f'Next.js (Udemy) قسم {sec}', f'https://www.udemy.com/course/nextjs-build-dynamic-fast-scalable-web-applications/learn/lecture/{lec}', t)
def CB(n, t):
    return ('Catalyst Backend', f'https://learning.catalystai.llc/learn/courses/backend-mastery/lessons/{n}', t)
def CF(n, t):
    return ('Catalyst Frontend', f'https://learning.catalystai.llc/learn/courses/frontend-mastery/lessons/{n}', t)
def MZ(n, t):
    return ('مازن (AI Engineering)', f'https://arabic.tech/learn/course/46/lesson/{n}', t)
def D(label, url, t=''):
    return (label, url, t)

JSNOTE = 'https://app.notion.com/p/42737002859181e99410f1355f992f9c'
NOTES = 'https://app.notion.com/p/4273700285918112abd7d564b0d9b879'
REVIEWS = 'https://app.notion.com/p/59a7abc01bb541de8ba6503b5d95879f'
BRAG = 'https://app.notion.com/p/4233700285918110a4cdf59e87c64da7'
JOBS = 'https://tinyurl.com/omar-jobs-cairo'
NEET = 'https://neetcode.io/roadmap'
