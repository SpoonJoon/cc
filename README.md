# chums club

A webring of friends.
Everyone's at [yoojoonhwan.com/webring.html](https://yoojoonhwan.com/webring.html).

## Join

1. Add yourself to the end of [`members.json`](members.json) and open a pull request:

   ```json
   { "id": "your-id", "name": "Your Name", "url": "https://your-site.com/" }
   ```

2. All you need are some hrefs!

   ```html
   <a href="https://yoojoonhwan.com/webring/prev.html?from=your-id">←</a>
   <a href="https://yoojoonhwan.com/webring.html">chums club</a>
   <a href="https://yoojoonhwan.com/webring/next.html?from=your-id">→</a>
   ```

3. to go to a random chum:
   ```html
   <a href="webring/random.html">random site</a>
   ```

Inspired by [bob's club](https://bobs-club.net/).
