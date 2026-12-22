// The test set. Updated for all 164 cp-algorithms articles.
//
// accept = article ids that solve the problem (the last part of the article path).
//          Several ids = several correct approaches.
//          Empty = no article covers it, so the coach should help from general knowledge
//          AND say so (fromArticles: false).

export type EvalProblem = { id: number; problem: string; accept: string[] };

export const PROBLEMS: EvalProblem[] = [
  // ---- Disjoint set union ----
  { id: 1, accept: ["disjoint_set_union"],
    problem: "There are n cities and roads are added one by one. After each new road, print how many separate regions there are. n, q up to 2*10^5." },
  { id: 2, accept: ["disjoint_set_union", "depth-first-search", "breadth-first-search", "search-for-connected-components"],
    problem: "There are n people and m friendship pairs. Then q queries ask whether x and y are connected through a chain of friends. n, m, q up to 2*10^5." },

  // ---- Segment tree ----
  { id: 3, accept: ["segment_tree", "sqrt_decomposition"],
    problem: "An array of n numbers and q operations: set a[i] = x, or find the maximum of a[l..r]. n, q up to 2*10^5." },
  { id: 4, accept: ["segment_tree", "fenwick"],
    problem: "An array of n numbers and q operations: add x to every element of a[l..r], or print the sum of a[l..r]. n, q up to 2*10^5." },

  // ---- Fenwick tree ----
  { id: 5, accept: ["fenwick", "segment_tree"],
    problem: "Count the pairs i < j with a[i] > a[j]. n up to 2*10^5, values up to 10^9. My double loop gets TLE." },
  { id: 6, accept: ["fenwick", "segment_tree"],
    problem: "An array of n numbers and q operations: a[i] += x, or print the sum of a[1..r]. n, q up to 10^6 and the memory limit is tight." },

  // ---- Sparse table ----
  { id: 7, accept: ["sparse-table", "rmq"],
    problem: "An array that never changes, n up to 10^5, and q up to 10^6 queries for the minimum of a[l..r]. The time limit is tight." },
  { id: 8, accept: ["sparse-table", "segment_tree"],
    problem: "An array that never changes, and q queries for the GCD of a[l..r]. n up to 2*10^5, q up to 10^6." },

  // ---- Sqrt decomposition ----
  { id: 9, accept: ["sqrt_decomposition", "fenwick", "segment_tree"],
    problem: "An array of n numbers and q queries: how many distinct values are in a[l..r]? All queries are known in advance. n, q up to 10^5." },
  { id: 10, accept: ["sqrt_decomposition", "segment_tree"],
    problem: "An array and q operations: set a[i] = x, or count how many elements of a[l..r] are at most k. n, q up to 10^5." },

  // ---- BFS ----
  { id: 11, accept: ["breadth-first-search"],
    problem: "A grid of n x m cells (up to 1000 x 1000) with walls. Find the minimum number of moves from S to E, moving up, down, left or right." },
  { id: 12, accept: ["breadth-first-search", "dijkstra", "01_bfs"],
    problem: "A graph where every edge weighs 0 or 1. Find the shortest distance from vertex 1 to every vertex. n, m up to 2*10^5." },

  // ---- DFS ----
  { id: 13, accept: ["depth-first-search", "disjoint_set_union", "breadth-first-search", "finding-cycle"],
    problem: "Check whether an undirected graph contains a cycle. n, m up to 2*10^5." },
  { id: 14, accept: ["depth-first-search", "finding-cycle"],
    problem: "A directed graph. Check whether it has a cycle, and if it does, print the vertices of one cycle. n, m up to 2*10^5." },

  // ---- Bellman-Ford ----
  { id: 15, accept: ["bellman_ford"],
    problem: "A directed graph where some edge weights are negative, but there is no negative cycle. Find the shortest distance from vertex 1 to all vertices. n up to 2500, m up to 5000." },
  { id: 16, accept: ["bellman_ford", "all-pair-shortest-path-floyd-warshall", "finding-negative-cycle-in-graph"],
    problem: "Exchange rates between n currencies are given. Is there a sequence of trades that starts and ends in the same currency and gives you more money than you started with?" },

  // ---- Floyd-Warshall ----
  { id: 17, accept: ["all-pair-shortest-path-floyd-warshall", "dijkstra"],
    problem: "n cities (n up to 400) and roads with lengths. Answer q queries asking the shortest distance between two cities." },
  { id: 18, accept: ["all-pair-shortest-path-floyd-warshall", "breadth-first-search", "depth-first-search"],
    problem: "A directed graph with n up to 300 vertices. For every pair (i, j), print whether j can be reached from i." },

  // ---- Kruskal (minimum spanning tree) ----
  { id: 19, accept: ["mst_kruskal", "mst_kruskal_with_dsu", "mst_prim"],
    problem: "Connect all n villages with cables. A cable between villages i and j costs c. Find the minimum total cost. n up to 10^5, m up to 2*10^5 possible cables." },
  { id: 20, accept: ["mst_kruskal", "mst_kruskal_with_dsu", "mst_prim", "disjoint_set_union"],
    problem: "Choose roads so that all cities stay connected and the longest chosen road is as short as possible. n up to 10^5, m up to 2*10^5." },

  // ---- Topological sort ----
  { id: 21, accept: ["topological-sort"],
    problem: "n tasks, each takes t_i days, and some tasks must finish before others start. Tasks can run at the same time. Find the minimum number of days to finish all tasks." },
  { id: 22, accept: ["topological-sort"],
    problem: "You are given a list of words sorted in an unknown alphabet. Find an order of the letters that agrees with the list, or say that none exists." },

  // ---- LCA / binary lifting ----
  { id: 23, accept: ["lca_binary_lifting", "lca", "lca_farachcoltonbender", "lca_tarjan"],
    problem: "A tree with n nodes and q queries: find the distance between nodes u and v. n, q up to 2*10^5." },
  { id: 24, accept: ["lca_binary_lifting"],
    problem: "A rooted tree with n nodes and q queries: find the k-th ancestor of node v. n, q up to 2*10^5." },

  // ---- Bridges ----
  { id: 25, accept: ["bridge-searching", "bridge-searching-online", "depth-first-search"],
    problem: "A road network. Find every road whose removal would split the network into two parts. n, m up to 10^5." },
  { id: 26, accept: ["bridge-searching", "strong-orientation"],
    problem: "Make every road one-way so that you can still travel from any city to any other city. Decide whether it is possible. n, m up to 10^5." },

  // ---- Prefix function ----
  { id: 27, accept: ["prefix-function", "z-function"],
    problem: "Find the length of the shortest string t such that s can be written as t repeated several times. |s| up to 10^6." },
  { id: 28, accept: ["prefix-function", "z-function"],
    problem: "For every prefix of string s, count how many times it appears in s. |s| up to 10^6." },

  // ---- Z-function ----
  { id: 29, accept: ["z-function", "string-hashing"],
    problem: "For every position i of string s, find the length of the longest common prefix of s and the suffix starting at i. |s| up to 10^6." },
  { id: 30, accept: ["z-function", "string-hashing", "prefix-function", "suffix-array", "suffix-automaton"],
    problem: "Count the number of distinct substrings of s. |s| up to 5000." },

  // ---- String hashing ----
  { id: 31, accept: ["string-hashing"],
    problem: "Given n strings with total length up to 10^6, group together the strings that are identical." },
  { id: 32, accept: ["string-hashing", "binary_search", "suffix-array", "suffix-automaton"],
    problem: "Find the longest substring that appears at least twice in s. |s| up to 2*10^5." },

  // ---- Binary exponentiation ----
  { id: 33, accept: ["binary-exp", "fibonacci-numbers"],
    problem: "Find the n-th Fibonacci number modulo 10^9+7, where n is up to 10^18." },
  { id: 34, accept: ["binary-exp", "phi-function"],
    problem: "Compute a^(b^c) modulo a prime p. a, b, c up to 10^9." },

  // ---- Sieve ----
  { id: 35, accept: ["sieve-of-eratosthenes", "prime-sieve-linear"],
    problem: "Answer q up to 10^5 queries: how many prime numbers are at most x? x is up to 10^7." },
  { id: 36, accept: ["sieve-of-eratosthenes", "prime-sieve-linear", "factorization"],
    problem: "Find the prime factorisation of q up to 10^6 numbers, each up to 10^6." },

  // ---- Binary search ----
  { id: 37, accept: ["binary_search"],
    problem: "Split an array of n positive numbers into k contiguous parts so that the largest part sum is as small as possible. n up to 2*10^5." },
  { id: 38, accept: ["binary_search"],
    problem: "Find the smallest integer x such that x^3 + x is at least n, where n is up to 10^18." },

  // ---- Dijkstra ----
  { id: 39, accept: ["dijkstra", "dijkstra_sparse"],
    problem: "A grid of costs, up to 1000 x 1000. Moving into a cell costs its value. Find the minimum cost from the top-left cell to the bottom-right cell." },
  { id: 40, accept: ["dijkstra", "dijkstra_sparse"],
    problem: "A weighted graph. You may make one road free. Find the minimum cost to travel from city 1 to city n. n, m up to 2*10^5." },

  // ---- Covered now that all 164 articles are loaded ----
  { id: 41, accept: ["knapsack"],
    problem: "n items, each with a weight and a value. The bag holds weight W up to 10^5. Maximise the total value." },
  { id: 44, accept: ["maximum_average_segment"],
    problem: "Find the contiguous subarray with the largest sum. n up to 10^6." },
  { id: 47, accept: ["edmonds_karp", "dinic", "push-relabel", "push-relabel-faster", "mpm"],
    problem: "A network of pipes with capacities. Find the maximum amount of water per second that can flow from s to t." },
  { id: 48, accept: ["convex-hull"],
    problem: "Given n points on a plane, find the smallest convex polygon that contains all of them." },
  { id: 49, accept: ["sprague-grundy-nim", "games_on_graphs"],
    problem: "Two players take 1 to 3 stones from a pile of n stones in turns. Whoever takes the last stone wins. Who wins with perfect play?" },

  // ---- Not covered by any article: help, but say it's general knowledge ----
  { id: 42, accept: [], problem: "Find the minimum number of insertions, deletions and replacements to turn string a into string b. Lengths up to 5000." },
  { id: 43, accept: [], problem: "Given the start and end times of n meetings, choose as many as possible that don't overlap, for one room." },
  { id: 45, accept: [], problem: "Count the subarrays whose sum is exactly k. Values can be negative. n up to 2*10^5." },
  { id: 46, accept: [], problem: "Find the length of the longest substring with no repeated characters. |s| up to 10^6." },
  { id: 50, accept: [], problem: "Count the numbers from 1 to N (N up to 10^18) whose digit sum is divisible by 3." },
  { id: 51, accept: [], problem: "For every element of an array, find the first element to its right that is larger. n up to 10^6." },
  { id: 52, accept: [], problem: "A tree with n nodes. For every node, find the sum of its distances to all other nodes. n up to 2*10^5." },
  { id: 53, accept: [], problem: "Find the length of the longest palindromic subsequence of s. |s| up to 5000." },
  { id: 54, accept: [], problem: "Count the ways to place n queens on an n x n board so that no two attack each other. n up to 12." },
  { id: 55, accept: [], problem: "a[i] is the maximum jump length from position i. Find the minimum number of jumps to reach the last position. n up to 10^5." },
];
