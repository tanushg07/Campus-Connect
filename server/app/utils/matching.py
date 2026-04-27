def compute_match(user_a, user_b):
    if not user_a or not user_b:
        return 0, {}

    interests_a = set(i.lower() for i in user_a.get_interests())
    interests_b = set(i.lower() for i in user_b.get_interests())
    common_interests = list(interests_a & interests_b)
    interest_score = len(common_interests) * 2

    vibe_score = 0
    vibe_matches = []
    if user_a.studyStyle == user_b.studyStyle:
        vibe_score += 1
        vibe_matches.append(f"Both prefer {user_a.studyStyle} studying")
    if user_a.activityLevel == user_b.activityLevel:
        vibe_score += 1
        vibe_matches.append(f"Both have {user_a.activityLevel} energy")
    if user_a.timePreference == user_b.timePreference:
        vibe_score += 1
        vibe_matches.append(f"Both are {user_a.timePreference} people")

    same_branch = user_a.branch == user_b.branch and user_a.branch != ''
    branch_score = 1 if same_branch else 0

    raw_score = interest_score + vibe_score + branch_score
    max_score = (max(len(interests_a), len(interests_b), 1) * 2) + 3 + 1
    percentage = min(int((raw_score / max_score) * 100), 99)
    if len(common_interests) > 0 and percentage < 20:
        percentage = 20

    icebreakers = []
    for interest in common_interests[:2]:
        if 'coding' in interest or 'programming' in interest or 'dev' in interest:
            icebreakers.append(f"You both love {interest} — ask about their coolest project!")
        elif 'music' in interest:
            icebreakers.append(f"Both into music — swap playlists and discover new artists!")
        elif 'gaming' in interest or 'game' in interest:
            icebreakers.append(f"Gamers unite! Challenge each other to a match in {interest}.")
        elif 'art' in interest or 'design' in interest:
            icebreakers.append(f"Share your {interest} work and get fresh feedback!")
        elif 'fitness' in interest or 'gym' in interest or 'sport' in interest:
            icebreakers.append(f"Workout buddies? Plan a session together for {interest}!")
        else:
            icebreakers.append(f"You both enjoy {interest} — that's a great conversation starter!")

    if same_branch:
        icebreakers.append(f"Same branch ({user_a.branch})! Compare notes and collaborate.")
    if user_a.studyStyle == user_b.studyStyle == 'group':
        icebreakers.append("Both prefer group study — start a study circle together!")

    details = {
        'commonInterests': common_interests,
        'vibeMatches': vibe_matches,
        'sameBranch': same_branch,
        'icebreakers': icebreakers[:3],
    }
    return percentage, details
