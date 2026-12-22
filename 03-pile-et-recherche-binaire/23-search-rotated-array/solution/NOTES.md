# Notes — 23 Search in Rotated Sorted Array

- **Complexité** : O(log n).
- **Piège** : `nums[left] <= nums[mid]` avec `<=`, pour le cas où `left === mid` (testé par `[3, 1]`).
