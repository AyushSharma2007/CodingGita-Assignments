# Q1. Richest Customer Wealth: Calculate the total money for each customer and print the largest total.
accounts = [[1, 2, 3], [3, 2, 1]]
max_wealth = 0
for customer in accounts:
    total = 0
    for money in customer:
        total = total + money
    if total > max_wealth:
        max_wealth = total
print(max_wealth)

# Q2. Count Matching Pairs: Find all pairs of positions where the numbers are equal and print the total number of such pairs.
nums = [1, 2, 3, 1, 1, 3]
count = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            count = count + 1
print(count)

# Q3. Contains Duplicate: Check whether the list contains any repeated number and print True or False.
nums = [1, 2, 3, 1]
has_duplicate = False
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            has_duplicate = True
            break
    if has_duplicate:
        break
print(has_duplicate)

# Q4. Maximum Number of Words Found in Sentences: Find and print the largest number of words in the given list of sentences.
sentences = [
    "alice and bob love practice",
    "i think so too",
    "this is great thanks very much"
]
max_words = 0
for sentence in sentences:
    words = sentence.split()
    word_count = len(words)
    if word_count > max_words:
        max_words = word_count
print(max_words)

# Q5. Find the Largest Sum of Neighbouring Numbers: Find and print the largest sum of one or more neighbouring numbers in the list.
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
max_sum = nums[0]
for i in range(len(nums)):
    current_sum = 0
    for j in range(i, len(nums)):
        current_sum = current_sum + nums[j]
        if current_sum > max_sum:
            max_sum = current_sum
print(max_sum)

# Q6. Create a New List Using Index Values: For every position i in nums, add nums[nums[i]] to a new list ans and print ans.
nums = [0, 2, 1, 5, 3, 4]
ans = []
for i in range(len(nums)):
    index = nums[i]
    ans.append(nums[index])
print(ans)

# Q7. Concatenation of Array: Create and print a new list that contains all the values of nums two times.
nums = [1, 2, 1]
ans = nums + nums
print(ans)

# Q8. Running Sum of 1D Array: Create and print a new list that stores the running total of nums from left to right.
nums = [1, 2, 3, 4]
ans = []
total = 0
for num in nums:
    total = total + num
    ans.append(total)
print(ans)

# Q9. Move Zeroes: Create and print a new list with all non-zero numbers first in order, followed by all the zeroes.
nums = [0, 1, 0, 3, 12]
ans = []
zero_count = 0
for num in nums:
    if num != 0:
        ans.append(num)
    else:
        zero_count = zero_count + 1
for i in range(zero_count):
    ans.append(0)
print(ans)

# Q10. Remove Element: Create and print a new list containing all numbers from nums that are not equal to val.
nums = [3, 2, 2, 3]
val = 3
ans = []
for num in nums:
    if num != val:
        ans.append(num)
print(ans)

# Q11. Shuffle the Array: Alternately pick one value from the first n values and one from the next n values, then print the new list.
nums = [2, 5, 1, 3, 4, 7]
n = 3
ans = []
for i in range(n):
    ans.append(nums[i])
    ans.append(nums[i + n])
print(ans)

# Q12. Kids With the Greatest Number of Candies: For each child, check if adding extraCandies reaches or exceeds the current maximum candies.
candies = [2, 3, 5, 1, 3]
extraCandies = 3
max_candies = max(candies)
result = []
for c in candies:
    if c + extraCandies >= max_candies:
        result.append(True)
    else:
        result.append(False)
print(result)

# Q13. Count Smaller Numbers: For every number in the list, count how many numbers in the whole list are smaller than it and print the result list.
nums = [8, 1, 2, 2, 3]
result = []
for i in range(len(nums)):
    count = 0
    for j in range(len(nums)):
        if nums[j] < nums[i]:
            count = count + 1
    result.append(count)
print(result)

# Q14. Find Numbers with Even Number of Digits: Count and print how many numbers in nums have an even number of digits.
nums = [12, 345, 2, 6, 7896]
count = 0
for num in nums:
    text = str(num)
    if len(text) % 2 == 0:
        count = count + 1
print(count)

# Q15. Plus One: Add 1 to the number represented by the list digits and print the resulting list of digits.
digits = [1, 2, 3]
carry = 1
for i in range(len(digits) - 1, -1, -1):
    total = digits[i] + carry
    if total == 10:
        digits[i] = 0
        carry = 1
    else:
        digits[i] = total
        carry = 0
        break
if carry == 1:
    digits.insert(0, 1)
print(digits)

# Q16. Remove Duplicates from Sorted Array: Create and print a new list where every number from the sorted list appears only once.
nums = [1, 1, 2]
ans = []
for num in nums:
    if len(ans) == 0 or num != ans[-1]:
        ans.append(num)
print(ans)

# Q17. Merge Sorted Array: Take the first m values from nums1, add all values from nums2, sort them in increasing order, and print the new list.
nums1 = [1, 2, 3, 0, 0, 0]
m = 3
nums2 = [2, 5, 6]
n = 3
merged = []
for i in range(m):
    merged.append(nums1[i])
for j in range(n):
    merged.append(nums2[j])
merged.sort()
print(merged)

# Q18. Make Pairs and Get the Largest Total: Pair up all numbers so that the sum of the smaller number in each pair is as large as possible.
nums = [1, 4, 3, 2]
nums.sort()
total = 0
for i in range(0, len(nums), 2):
    total = total + min(nums[i], nums[i + 1])
print(total)

# Q19. Two Sum: Find and print two different positions in nums whose values add up to target.
nums = [2, 7, 11, 15]
target = 9
found = False
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            print([i, j])
            found = True
            break
    if found:
        break

# Q20. Find the Balance Position: Find and print the first position where the sum of elements to its left equals the sum of elements to its right, or -1 if none exists.
nums = [1, 7, 3, 6, 5, 6]
pivot = -1
for i in range(len(nums)):
    left_sum = 0
    for j in range(0, i):
        left_sum = left_sum + nums[j]
    right_sum = 0
    for k in range(i + 1, len(nums)):
        right_sum = right_sum + nums[k]
    if left_sum == right_sum:
        pivot = i
        break
print(pivot)