/* ==========================================================================
   Math Master — Rigged Original Abhinay Sir ("Guruji") Character Engine
   Drop-in file: guruji-mascot.js
   - Exact original Abhinay Sir cartoon face, hair, glasses, mic & blazer
   - Multi-layer rig: Separate Head Layer + Body/Torso Layers (zero seams)
   - Live Cursor Head-Follow when standing (returns to calm front when idle)
   - Crossed-Leg Sitting Pose (Chair + Pair ke upar pair)
   - Exam Desk Pose (Office Chair + Wooden Teacher Table + Cool Mind Mode)
   - Calm natural human breathing (no robotic constant waving)
   ========================================================================== */

(function () {
  const GURUJI_UPDATE_VERSION = 'v7_rigged_abhinay';
  const GURUJI_SEEN_KEY = 'math_master_guruji_update_seen';
  const GURUJI_LATEST_UPDATE = {
    badge: '🔥 NEW UPDATE',
    title: 'TSD Class 1 & 2 + 24h Offline Mode!',
    text: 'Time, Speed & Distance ke Notes, Tests, 45 PYQ DPPs aur 24-Hour Offline Mode live hain. Aap mujhe kahin bhi drag karke khada ya baitha sakte hain!'
  };

  const LAYER_HEAD = "data:image/webp;base64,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";
  const LAYER_BODY = "data:image/webp;base64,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";
  const LAYER_UPPER = "data:image/webp;base64,UklGRtoeAABXRUJQVlA4WAoAAAAQAAAAsgAA2wAAQUxQSDsBAAABgFDb2rTjllBCCSmUUEIJKZRQQgkpzj/xvcPz3HcwRcQE6N////7/9//PkvjFtVn4xh7GJNP+wF4GloFlgGVYBvZQ1hxKR3TX9QHKB3TfexPEo4fuPyGTxwChGsE8hch1Gs9R3qgcx0ucabyGmsRbsBm8xxveR8jBkXY/ZN4LuTumTsm+C/IfIxxcFHi4JJhjmKh9gaYwDCMtoxm8tIw2mEC0wBRiSDCMOYapdZhj+IWxpfC2CPYWwOAjePw1XP4KPu9qmjcaE33dBFmmtuSCKskUVZEtakk+qJycUSl5ozIq64RUQKbo4AGVN0PSZ6rpR5OWaWPQLNPGoNRYHJplyoxuWGBsDAwTa4yFofRYGLJM2TFMskzJMU6yTJYpNbqRZbJMx5QHHemA5JG+omuPpFu67dLBRIiDPQoAVlA4IHgdAABQYQCdASqzANwAPlEkjkUjoiEU+z0kOAUEs7dwYADkB2Dn4eX4+Tlgy8hT/oD/Oe4BzqPMB5tXpG/vu+a+g1+wHlM/C75RGaZf0j8R+//+3/kT5t/i/yb9a/tn7Of3b2NP5Lw7eZfun+D9FP4z9evvP9c/d7/F+1P9+8R/ed/Ef0b2BfxX+S/3L+zfux/hfUh+FfgJZx/VP7z/afYF9UPmP91/vX74/3zz3f2/0O/J/6J/bP6h+Jf2Afx3+Y/3n+0/vL/d///9R/3r/h+O/9q/sn/M/w3wAfx/+i/6P/HfvZ/kPpP/mf+r/r/9J+6ns1/OP75/y/83/qvkE/ln9Z/2P+N/wn/y/zn///933qexj0Xv20/7ptOXjdUGil4Q2nil43VBolKnhSBKQQZZLghS8bqg0Ur58pAlIHzD+J9G5igi2zQ1371ouqbDH8YlCSm+2Usn+jwEn89tDtLc7xlUm7T+NPg/JmrKy8pLrSTwOGYKaIxjnBpZTVNOr0p1+LRfAb71kDPKHV3GDGeToGYoE4rRGr6NTdm4Caik3K4oz/Y2vSOILEgaElg7CeYz3ZftnVr8B0R171+xy3/XJhm9gYCugMJgW6H/kJvZf9krxXn/ZhVwaGsMr9/ARVlcjmWqZ2vH9Qroh1SxYNCOb4UR8Nz7qgk1yu6UrsLOIfDcvqye/c6fZ/6hYzA2OWl1pJduJWu37UaPKfbp6+9JqSzMIfLUNftkxjH4u0B50YRozF9KZTDmD2ra8MEM2PewugrHxwfLhwj/v8SdfChscaKw4stRkArHuj8XZAwvgBHaolRwp7jSUeAaZz3QyTGVMxhrGKlfhOwc4rBP8gvEowaaWXh+axJfnfKZv/++WH4LGw8esjGNndj+vPklCBDHGSa7X2Lg64bIMJN8NJmjHOH4ZXyUiz742PlVaU5fFSdvLFy8g7rLFE92cV5cZjeYTh3az/ctV5Ncaw1IlLXNmF9Byneo2CPn/Qmfhxoo6krrmN8Zol/eoPswrevvLwffIz77CFvAlJvRbxJtAAqea05XST4AAP7bJQinxgAAA2cAFKgBsiARuAMKY/Ip/eL5UuKm9ZvEGyHInfBK1nI/nahAxvh1qxv8875Pk2i3ARBfNgfp6gv15hLVVgTfIWzKMer6aXuCUxLw4TPWskyWJR97G7cMnet7svztSnkq7as7zbe++KajtFyKQsLVJ6MxCUc9f+BnR58C4ObZDP0YsUV7NA1+iwFJXNyNsSgDLAD8r/NCkhZcduqXByYhmJkjkFLXo65x3D7x1+9U4HPBerXONSDRLfiv/DD3b/NwdGIjShVOfUfqWAFBPoYraayXDCcaL59Ex2y7rBcprzz/td1eS+cxUfxQqhXuR92A3+WqtRR1laKO3qDLGG6jVybETMbtrUIUGBeL99z1loct6rfSAa4z0dqDo081O6PTVidNuYQxZPWBELh8rs+kjVAWvYFFjtDXgdOzjg/ToZxdIMz6UUX7X0n5Wiw6Ej+/wk2sFixJ/9ooxpk9dw/0Nwcfay0YQmxhR/LKv7dABWcjeYqPOdbxqlE7IzZ2U7tKOyxHfvgGKrx/9PUPH2LENUWHF8CbLDLmxc7sKaatIpXwhXDn5uoRaknFFqU9M3AloCxDFN7Wy5XDpyMDPt+lDY+Ajg3Zxmq16smpsnp86yUa1Pi9Iiqe7IPC4sXV9mEGsQ+SqzOfPbVbosHRTYMys7gmAV73b4HTMpJhIvWgkar8OC/g6ZZBhio97Umf8nJJccl/U8H3oyAlf0fDnscWWLNzCcAFzs/GCae9vkopJmvfdrhVzj+gfKalOTaRCOly2tXYG1kfIYbO87nYx0XknTBvJ3vUxwDGT4vRHBdW/6mprWHTqNvbnbSn3Sz1ybHhQUG4PiWTcqIDzcc4X71c7NVLsMANtyT9GS9O0TOwQN1Fq920oPkiXM2PYJYQkreEppQG1WnY/KWrEob+6gVlI1o/48/Fw/zs5X7JbjG0pI1VhK0MxSzETAHfBD/4d9vRT+6ozNoY+vlOti7SE/5afOAHd3chdBrPprI6FtNrvmhS2+DBsAAw3pkIxThbZ1wn6F/zCRcgP8ostyNaIqsWmo4oC/BIEeFI/JthuyIPKZL36sdREs0b6f3G4rUXxiXW4abqCCp3wvzcEPQa1BIV+oHVDaFqsQHSKUoIYbej//p6PG5QjaeCe1qICfV0ndV0BBcvxnYR9pOieH+4BmUNKVx9uEe7cpFVhmhIWCyrIrz4lKCynsdF0iO8qcd57xrIO/KAfVj9OhT7Ag1h1dcYIRm864NthussF8ypaDLBNbo33vbZP4Y4mWgWtOQIuid8hFnFi6OPsWwxQOj5XeiVA+Qd53AHVB/DDuw2T/x3TKvo5KUxF+i6XeGtQutNJ1sTPuQ8GhlYodn/89qXKp+Y/+pbo3XzYjNWRR819t6kKab5+OZ5JSaPEXO4ogjVl3Y9ZGORLeEAIUs2jJ9mDFNxcuI9bI1VsK+VVFwhiwnxKxCTa4OmXmcYM+3ACw4T778T6bObOEHZiq8y4edpYIKZREtXv/l2GpbM9q99V0YvZVifEKFA41Rt6Gh+tZ1PhdrEJQRZY3JYtcCmqDS899+D9ClXu2pXL1oMyf5w8js+UWOjKQGa2UHph+j0plJm/ZVfZCeCXlsx5dbYdHJSa2Rp2Nle/9ZRQDM2qWr2mTQBiV6m7ryNFsf4ff7lx49XUU7/xrpCKdK5FriT2K5TRZVNKlh07mmnoeCHr03yOtADFTn/zWvEh6m15TgSepldpf65yhk2yCF7qE71TB2vv6VMauIaKJy647YJ9rfUrmWL95uKbpAx0D1UMrlX83mmRCs2fggblwNIEWoxwVHwXgohD2h77Let3wlqbToyovH3yMq2lh2FE/hbVhd9FtSymmoSF568CDrW/pLZeV3DJ5Ar6glg81npqibpXq3hRsJfjxwhbIi9zyGbF+SDrhGKcrWBh3HZx6Ucylg0Sm8dUk7e7snNztawwKsx+p/agzAtBoUX351omw/UtvRBeXu+anqUtd55nXylyUkbBmghn0q5fKA8axKjb59SVYwWvXtUFDrL0MJ+5O/0PFqxrq5WrKoBKlwlOjPgHvCZC5eSdXF+k6rGiQU/wWPLpp11OpJQDwIXZThl/dg0z0lGTT5ueDdDPLcgsE83gYQ3nlRi0FFwR45T797mvJ6WGW3tBuH51twEVrhWGduZO4M+w4COTvHXjh9dnC+mZfLo/b3Xa9oGUV6obWJ9gIkdGEzis5hhh6UbS7jFugowWsbi1KWwtogw49Ng/FRgxUdlPmbS8V+u6qFPLqDEPFtnlH0XWIwUGVjAz/ypqJSuQbzrsg0i0vbfv0FJWj8HnBGVZMcmj1IiJfgFyCA+e8frOmsQ9BzPbllpvlhw0rCfaz0nSF+XNW0FQp+sNnvHmYJP8USRpIvlFQDhElsrZw+fosc+4z55BlZOZuFyy5S8on5JxlIp2b9RmGM/dcjtHT/QxA99Sxai+DzWjl8W/ulatP/VEoo3kCIUgBh3tL+3SGZVl43WKt7kLFKDQEJWOg9eXH+qbHmwWuzCTxmLbV7eLaj8Vv9Pp+MQ+RE8URscrAKp2nxc9PlfSayS8bFNgYPR/ZiWF8hKSpwpLb5qQogn+ru6N+S964n9KGtBmvrbGVgStAC26nLx9EBEQ6p31vy+e/mg90gnwyUjAb6j9aacSk83e+qgwOUkit7VdpRsGEJOcF/OqZctj+qaY31CEfQnIitdB7uVXwyZKb1NNdRFQGbzTq7GqfoLKBoYTqGwp/mYU8I34L3uA8STK9IcSUkiW+8zDvCl/9DqIkuyhE3meGnNpiUS6rncj62ndHn9mEFJ4JL9OwVBjJv/+eNGJOut282tRcET+PKrYR/5FD58W1i07RZSOS33pDhs6RYEUYZAMPoFfb911jsIze6lnTU8pXVqWnuenbhEu9k+BZxyREv3EKmTm8D3gUqWy6J43jMxPEn0v9GdvEEvI9bDufusT3LEqg7aWJanFksJofRrPZubGN9SDJFfjnOhh/iYb18PyJzqeC/o7EXshgjCT5yxClIIT3dJCVzfxyYSCqxFS/bluvYI4z1Uguqe5YqpAmjRf67NGUQQ1NX97RNcgteCnfE6x2DBbaKIyT5YIrcSLdM1sZoMziudNxHV7vgboQXUD6HDOL01Y6pDLYeX83ywMwFj+dzcR1U6TxbQPuRy3yivHsDJccFE38NFedcb4syE3ZoUNc6gzmktjB8f0CsUnYmq4PN6fUj8uBgfwxHE/ejaAWISdT6AtArr8fut8FGYPZVF6ruVu67nUnK/CktwV2wxKFk6DDDeuxtIWVaEI4S+V+YZPXS9dneX2af0euRlXQ4jy+IYeFPzEe048of+eVlhjE62R3dCvgURSTgmQx6tNqr6MYpUXTpgKaNYuja+Z7GAY3pMw5TtqCYbBJSL6+aizr2Jz+giiMKsytFYjrfVoqFrBc7Ie+BHNBh4DesPc4bCE++/wojMrhnveqaOE1urrsjjdE4kMI8fPbmu31edPHZXB1Es+QBpYfRzzMu311iS96Svi4adK1/wx/n4HeM2ch4dRMbsQBljF8PwvlPPbJt3WjGWPPyOrOR4XArKELa3mcv/Vug/geNS1dQPZjYNLn3DYtNiB9GVrGROkKh5LVRe3OTyFktnAaNKvMF4GbuvjslnnRQGzVh12Y7DOsHjO4YT7ajUWFZVx8t1L7m9Sd5d3Q1SFy7hUfsoZ6FY4h4+KL8/wXEww1T5AgRnpQq4Pb3iU5R5BrxQTJsC+r5PZ13sES8bNJm6SOXrbCN/slvt7VbLRlb/FXMFbYE911JwkyPrYnsSkTSGrnatjhrpspoZwky1O+oyPnh0rctEUcvCRR/YNCz5UN8onhqn2wB2H+R2L7sQfbGjKIsR9d2VfLqvqWC6CeQlfh5mfR7DZmc01lws2m7lDK/f5BZKxxasnPa0y2ltCAGx7jCGFB7cbKIAjifu4zrqBD1JETrvijHZnmmVS0apogfUCXJ93I4manL4jCMZ6/6nJNMFWedFZvxLuM96GydxIxf7/9NY/kinNfhR3/3chK2ODB6sZRgz9pW/FNJuoi1QJne/8F8Ew2VgLvx/BZprvoa4ya551KAVoMuZRve6QziKoB281wzRcYo+arHo1RN6ouQWDApFp13z/IqmF9U8h3cP1fZ5+VKt08NFfpcMjbVwG9wdpJUq7Scn9liMoXgGFmL3MPd4kAV73vnXJ+E5GTLRFot4XWNRj4ExuQvkcCR9CVRnBmje9vQ9s6skYyoPnigYJk32avv5lm9MkXOHQEwDBc2dAZBUXL96ZHH14OH0MUZ6uHCuvItxlYaQsX8zuQ95uNj9wICMJlGBqct1AVqTfdLcqATH/tqWG61zcnHao3plYoZZ8XWg+PoY5EmhC0C9YH8yg14OY4M8AvekMmKyjN/JFgLZk62gIoEWF4zlzZwuyWQtndgO0+rZYdRo3FMU3UA4sxhxX8oQoR9+AwAK2wZi1h8WKp1zjllKzH+7VaAKPAXK31+jYRC0vbUHtSQ7x+UhMEoSrY8kqmXMNHdNhoCSH40dhxYEeYCeRacEQANRsQxWCigmFUMNgcKyOwD5rac9rTl4zYOGZEzhfqCho3hMT+wnjq0hZ0B/CRPlJ1WLTNa8ba+R6RErScfyhYO7odLFdMU1UpVD1YrEzgI/E2XD01EPPqqeZGVyj9d5UtOZyIOQeINYwzFqUjWT1ErLaa0dG5b01F7EhCPbVOf8an+AtvLn8kvwagfKHPeE92xY/XoJFztKPisp41igzJzj1LB7/AaY/Q5A0Ze8nLdZbfQnYcYnC8dFJ8YBUdJ5eEqYghaspj2sdMZbouw7rNoJg+QkUVHK7qK7tETLqQSc6HtQK4AzUL6DX7lc0KjbFbdUPHsdmDrtg61ewL6Wu7GSnAO/ltwqCuBP5ZcaN/NDuuKmJR8ES4Rg9VPYz1WA5uzXQK4mHY55tv6tZA+niTlyTH8vdnIRR/PRPt3xddj7a7IiFvPQZo1L51QArsBZhkpEHUUWDV52D0aGtkUurayzrTuVdt54dJ3JB1mF3cjaPurevmyaSR3hmRpGiNQKNTFfoH8ZoAUBrIeiTqcxGdTXPF5mDFm6HeJ4ScyQRVfwmOe/v+odhLn+TP29COx7HpkWtffyJJ/i9O/LRtjbJZYqwXxn55qeGL39gu6genUM3dKKAyhnJ24cDjl+JTEMube4hKd2dD+YV7zIsrzO7xow4/4NeNeNwW1DN9iHtILi3cwP9V6GS+TLT9OYT6yoM+rkwG/4m67spp5g4M5Oz7fjlWPgR7PkFs+lIcLbNkkZxisYRCz7Yz9WHFWbEEWu9A4Q5K0cKY4266XkBOl42Y8p3ne4ZXGFtYesO53LeKru68MNVzNP7hmypQTrUybZFkGozwUbhMrj8cZnzOTJLIhUYWIYkVqpDQu2wsjAMd6FcmIAfNTZcLn5G70eERF0ELP/Lbu9CJatcuPSxONan3GgET6One1b3iPLZFDwkZSlyMHiM4ay/qWCKZBkD+dGeKSXnaLeKdec+esL1iZivG77eEpctFLCjgBoEcDFSmKLaCgfT2vloXquGk8qsP0nBv6J72INkm4tEgx7sI1JcIcXXwi3y6EFddsjd1DAclhPVYNIdTpV2+mb7kX8DYOoyU7UE9gg2xcSTXWWGIYh/ZRb7wR2Kh9SJ/aweNJ6zECvsN+JZE/kWvhT8UwjUToaFX/JA83VmB8GYELOZN9tTUFDYMDAZlj7nJ5prxey4eKG8eRhDhXQixBzpAe8gQ0WTWptzD4aNx9cLuc6Xib4z9+lIptWe/5PPjWmpVhPbZWBSDEQB9WndXejK4vk6hu0tpcAubqFP4GEGyDNm/ujsrBmA3yxfdkthSFnc/rh59ZbcHe44HMf/BEkHHJdn3N3UOVQs3WltrCCcTb+J9qieY9Ypit5D/aIh8JCVJYnISOY7IxlEWIPhJDeqMu+ce1KMey0V+hHq8zTxs6+GhFkEApcr8YOtc+DziWKukZT5CLFFJLyf09yi7BZXeIRAShBYMf7DFoA5d87QfRevFEIYT1YJlL6gsE+86xC7O6U4f4iVuy+7SVCCK5/eT/dKtRnULeKc2tr/Cp2jD/19ejp6jJk6lGcO/BJ0WyMINaqn2Gx7SK18ZvvwFUkTRfbJL+OYR0M1Mun8U5BvGRqupS3qzo6/+RveqXD/bs10du0ATtZd3vsx/VrBXQUhEy9bxgM4KE5ykabSrKj8hmYk+khuO0diojuXaET4s4xo9R8MTQIfZT3jma2kUQSDjV2Liyl0qDIkjKGOyqHLq2jHhg7pD2vmm+ZyKdR9bbG6Orscm7sqCfWs0VDOt4XwSufDEo/P7br5oyv4l6JXEjD6soHWUVbdHba0RzVYGfBs10ss5cSNBYzmUgyr8jY8RuoxpyZ07GtDkhromKLBIV+k1RXVbbkeWfKXFB9jEVBHCGX/fepwXspiwXrp3vti0XyAJ2U5PWOa3l1nxPqka+607dpq9vZ5yu1VG/ygMkJ4GdAWmn49MaytDjFkPBuxdsiOVoVXjnTbrJEchY+7+xAu8EIB+Cx3iK0ilJpG9jAFR9to5WVum3yHU1Tr8ND3sCnevCiTn2KGan1+gG+vXnaeT7uJW5E/CcB2HNIyZ4hr4vmdnt0aqT0wMFFtbuLnysGGjIaCF758cmMakR5tGPyWewNTMB9z0oLEzTCzT/KBqLDwgpPApQ4wiSO1EAp7nGYWiZzkmNMmb5P2jrgRu0AzgOzuw68CgjhwML1PKSqC1DQL02+ABmXB2rsbNWrPYXaeAc65TP8v4jiwKkrepBPC+JH7JGS3LRDevD1deIf9fWHFKu7Gngcz+SzOBjryrUKz1+P6y1PpzzZGWx+0hLVS8jSsQfvNE5CHImKtewY7UUYg/ukwEi6BbpdM+9RxTMoOClDousoLuHUPUl3GdGI4SDb8xNjvW+30JVszm8cKnUBkrcAk5APAcNZNkXQDJ+16LR/BP1aeLDyOSkX9i8o3uAGPgVOh0ErSFOYSa5yAq1P3U6SA6mNywXKZLg8E6hKknr8ov1lAHi91JX1Wr0eziC9erHokDGyFLTxE6fKXGN5v0g4BdOPUGPuf/d4363m0DmC65d7Tsk4/Q99mxUhOeCJyTGzV/NubE++R06kss4NOPfreDX+NQ7uF/Hhc5NVGJKK1sKFldnxGmXMSupaVhOMfNxXYSQQulhkcKZLXdhg71p8l9DzK9U5072sZlGAPoDUQoBCN1A9X+HSGgcxbcKQTgLzJIXsb3HuDxnJ/4/9R1CVZCX/YEbWcquHmXsSCzz+F5PbaU9MpuDrKnOjMVMTKIPTHe3Itj3qk6kKHYm7vxtHB9L5+1w0u/HyXz4jVhSdPLzCqDUKCGd3Ufr5MAHOzHarOfyH0gQG+OYcq/ymU0cy2ae0PxlWO4P9wXlEMFRFCxqIitT6CUgQn/G7Rq2mOnfCBS3p1Z8mBbuP5hFDZGh2D6tFhm4Ia0wek3Q/8aJ9RYSxji3T7+MwhtkzhxcOJ4k6TkiS7dzNfaiZvYZHcoQvQVOa/gur3mmwWijKJWF/B8ezn/MzXO2Gm8RqQ7U24XRTr8tzFW5vyfm6iGINLRyppFaGdQaE/6TCrndCeChiBVbNuvAh/OW4Yo41B7hAbmzWUgsAlouCeFM/4y3DK8Pt8dWas7CKF7D2WJXIu+danY/Z0weCUAu4224BK0s29Cpnxl0nQTAo+1ICrc0zp0aXR4bV5yzeyE2ID/f1SHTAhLNAw3WZvmTxH4Dlq12nRkyYkuihPFP5Iv1y+Zq9/cVrSmj+gLwzNiRgHwvuCk1QZNIdEozfYvVy75zOAx6wMtaUi37x4AWUNVy2McxzvOeH+csvdA6Z0QW/Xk1wKl/zhI5tNzwosaegNhDKbxxs8Km9DHPwcVBmi0CFz375Iq+tlV7t0vjU8FtHHrlmw388yd86GL129EReNLb+p2jCsr4uAcbGD4zxYWufqZraIUI4/USQPr381QFYUfxnDoud2nE5sPgnExPD8S1A71A9p3un49OMXvYVUNjIkjFfKhei+QmKf+rR9CkUGybnyAvw2nfa5K+LiC6ESzCsrApNKkwTEvB3G35tH5vs20qqv0lDAF1j4llDQEtRReNO6CSDNj9eqyEyxBxfbM/roVqONQz4MZ1Nz0o3nQmMulFxqxlKBVmrwRba2g90mpTNTRM8AColYuvWuJ7I+b/KcaePfW8LPKXVwiOxolPjhlve4crFx+UlxY7rLZLJGNShBJZLDXmrZxC4HEAbm7JzswDCTdmp2TZFyKWFRgEnIyINm4Mna+sBThyiNggcgfkScRDlfwHMLlcUKwg3MoukIUT4/c631pRpGfxktlWR8zhVni9TmUs5iwc3TA0ak2sVrgQ5PS575h/misZIl1MBHO+WLW7M5psCCNQy6Zy+q+FFiuufrPvkpZOsEkONrxvBY1JPCxIOSsxlRJggkIHLvxv59TVvnBN9L3ej+hvJcbBRxiYdOm0PuZtvq8out8gAeXlLctSV0Sx8CEuc2HAF8f+Z0IRBY1UMrK6lZ4Of0/NsVuMDZKVPp6ErMX6g85qWYFdKMXPDUmtuAqKQZ7weBhJKH4o1ilbzeZhpL1n33vUZIEskFo6is2uHcSY/bGZcKtQZuuyhcMNHzG8EVxOBXW4VrNfv9jAvIUWZTYemCwncfPRBhZ0GP5RiCEFdiugftGjWbNykCOt0wVflNBJKFFZAwY9ge0wUrAET1x9LEyulVG0gXSnVd24bdF/CNbpmgpTq7SfOMmEQcIVoIquGshcIbGPXViQ0l3L7j04+k5uc/O6PqHuC30CSpo6biM43n6EkVhzIbuxVvTtcx5Rb8aLPFFJD8uOj6Um9C+RabQ9IE3efCMinPFJcDPaZiQbBNy6TUaUzYWXWqr/1/RYeJFHxf3Esn+8DZu96BUCPOKxoBKtLHpaD3Yno0VJUCFGyCOsiiLEj8R2d0SfAlE7KSPz2qK0BQAAAAA==";

  let gurujiPosture = 'stand'; // 'stand' | 'sit'
  let gurujiMinimized = false;
  let gurujiUserDragged = false;
  let gurujiTalkTimer = null;
  let cursorIdleTimer = null;

  function injectMascotStyles() {
    if (document.getElementById('guruji-mascot-styles')) return;
    const style = document.createElement('style');
    style.id = 'guruji-mascot-styles';
    style.textContent = `
      @keyframes gCalmBreathe {
        0%, 100% { transform: translateY(0px) scaleY(1); }
        50% { transform: translateY(-1.5px) scaleY(1.008); }
      }
      @keyframes gTalkNod {
        0%, 100% { transform: rotate(0deg) translateY(0px); }
        35% { transform: rotate(-2.5deg) translateY(-1.5px); }
        70% { transform: rotate(2deg) translateY(0.5px); }
      }
      @keyframes gSteam {
        0% { transform: translateY(0px); opacity: 0.6; }
        100% { transform: translateY(-6px); opacity: 0; }
      }
      @keyframes gBubblePop {
        from { opacity: 0; transform: translateY(10px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .g-rig-body {
        transform-origin: bottom center;
        transform-box: fill-box;
        animation: gCalmBreathe 4.4s ease-in-out infinite;
      }
      .g-rig-head {
        transform-origin: 50% 88%;
        transform-box: fill-box;
        transition: transform 0.2s ease-out;
      }
      .guruji-talking .g-rig-head {
        animation: gTalkNod 0.75s ease-in-out infinite;
      }
      .g-steam { animation: gSteam 2.4s ease-out infinite; }
      .guruji-bubble-anim { animation: gBubblePop 0.26s cubic-bezier(0.16, 1, 0.3, 1) both; }

      #gurujiCompanion {
        transition: left 0.4s cubic-bezier(0.22, 1, 0.36, 1), top 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        touch-action: none;
      }
      #gurujiCompanion.guruji-dragging {
        transition: none !important;
        cursor: grabbing !important;
      }
      #gurujiAvatarWrap {
        cursor: grab;
        transition: transform 0.2s ease;
      }
      #gurujiAvatarWrap:hover {
        transform: translateY(-2px);
      }
      #gurujiCompanion.guruji-dragging #gurujiAvatarWrap {
        cursor: grabbing;
        transform: scale(1.04);
      }
    `;
    document.head.appendChild(style);
  }

  function buildGurujiSvg(uid, pose) {
    const p = pose || 'stand';

    /* POSE 3: EXAM MODE — TEACHER ON OFFICE CHAIR AT WOODEN DESK */
    if (p === 'desk') {
      return `
        <svg viewBox="0 0 180 140" class="w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(79,70,229,0.16)]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gDesk_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#b45309"/>
              <stop offset="100%" stop-color="#78350f"/>
            </linearGradient>
            <clipPath id="gDeskClip_${uid}">
              <rect x="24" y="0" width="132" height="106"/>
            </clipPath>
          </defs>

          <!-- Office Chair Backrest -->
          <rect x="52" y="24" width="76" height="80" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="58" y="30" width="64" height="68" rx="10" fill="#334155"/>
          <rect x="44" y="78" width="11" height="24" rx="4" fill="#0f172a"/>
          <rect x="125" y="78" width="11" height="24" rx="4" fill="#0f172a"/>

          <!-- Rigged Original Abhinay Sir Behind Desk -->
          <g clip-path="url(#gDeskClip_${uid})">
            <g class="g-rig-body">
              <image href="${LAYER_UPPER}" x="45" y="4" width="90" height="111" preserveAspectRatio="xMidYMin meet"/>
              <image href="${LAYER_HEAD}" x="45" y="4" width="90" height="59.3" preserveAspectRatio="xMidYMin meet" class="g-rig-head"/>
            </g>
          </g>

          <!-- Wooden Teacher Table / Desk -->
          <rect x="10" y="104" width="160" height="12" rx="4" fill="url(#gDesk_${uid})" stroke="#451a03" stroke-width="1.4"/>
          <rect x="18" y="116" width="144" height="18" rx="3" fill="#92400e" stroke="#451a03" stroke-width="1.2"/>
          <rect x="64" y="119" width="52" height="11" rx="3" fill="#1e1b4b"/>
          <text x="90" y="127" text-anchor="middle" fill="#fbbf24" font-size="7" font-weight="900" font-family="Inter, sans-serif">GURUJI</text>

          <!-- Open Register & Pen -->
          <polygon points="56,104 86,98 118,104 88,110" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="86" y1="98" x2="88" y2="110" stroke="#94a3b8" stroke-width="1"/>
          <line x1="110" y1="100" x2="122" y2="105" stroke="#4f46e5" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Coffee Mug -->
          <rect x="134" y="92" width="12" height="12" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M146 95 C150 95, 150 101, 146 101" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
          <path class="g-steam" d="M138 90 Q137 86 139 83" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
          <path class="g-steam" d="M142 90 Q143 86 141 83" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
      `;
    }

    /* POSE 2: SITTING RELAXED ON CHAIR WITH CROSSED LEGS (PAIR KE UPAR PAIR) */
    if (p === 'sit') {
      return `
        <svg viewBox="0 0 180 260" class="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" xmlns="http://www.w3.org/2000/svg">
          <!-- Ground Shadow -->
          <ellipse cx="90" cy="248" rx="52" ry="8" fill="#1e1b4b" opacity="0.22"/>

          <!-- Sleek Armchair -->
          <rect x="42" y="96" width="96" height="84" rx="16" fill="#1e293b" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="50" y="104" width="80" height="68" rx="11" fill="#334155"/>
          <rect x="34" y="172" width="112" height="14" rx="6" fill="#0f172a"/>
          <line x1="48" y1="186" x2="44" y2="244" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
          <line x1="132" y1="186" x2="136" y2="244" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
          <line x1="46" y1="218" x2="134" y2="218" stroke="#475569" stroke-width="3.2"/>

          <g class="g-rig-body">
            <!-- Base Supporting Leg -->
            <path d="M84 176 L104 176 L108 234 L88 234 Z" fill="#111827"/>
            <path d="M87 234 Q98 228 118 236 Q119 244 100 244 L87 242 Z" fill="#0f172a"/>
            <path d="M87 240 L118 240 L116 245 L87 245 Z" fill="#ffffff"/>

            <!-- Crossed Top Leg (Pair Ke Upar Pair) -->
            <path d="M58 176 Q84 166 110 186 L132 218 L116 227 L92 195 Q72 192 56 186 Z" fill="#1f2937" stroke="#0f172a" stroke-width="1.6"/>
            <path d="M118 222 Q129 218 144 227 Q144 235 126 235 L116 230 Z" fill="#0f172a"/>
            <path d="M116 228 L142 232 L140 237 L116 233 Z" fill="#ffffff"/>

            <!-- Exact Original Abhinay Sir Upper Torso + Separate Rigged Head -->
            <image href="${LAYER_UPPER}" x="22" y="18" width="136" height="167" preserveAspectRatio="xMidYMin meet"/>
            <image href="${LAYER_HEAD}" x="22" y="18" width="136" height="89.6" preserveAspectRatio="xMidYMin meet" class="g-rig-head"/>
          </g>
        </svg>
      `;
    }

    /* POSE 1: STANDING RIGGED (EXACT ORIGINAL CHARACTER + CURSOR-TRACKING HEAD) */
    return `
      <svg viewBox="0 0 179 331" class="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" xmlns="http://www.w3.org/2000/svg">
        <g class="g-rig-body">
          <image href="${LAYER_BODY}" x="0" y="0" width="179" height="331" preserveAspectRatio="xMidYMid meet"/>
          <image href="${LAYER_HEAD}" x="0" y="0" width="179" height="118" preserveAspectRatio="xMidYMin meet" class="g-rig-head"/>
        </g>
      </svg>
    `;
  }

  /* Live Cursor Head-Follow (Smooth & Natural, returns to center when idle) */
  function setupCursorTracking() {
    window.addEventListener('mousemove', (e) => {
      if (gurujiMinimized) return;
      const mainSlot = document.getElementById('gurujiMainSlot');
      if (!mainSlot || gurujiPosture !== 'stand') return;

      const rect = mainSlot.getBoundingClientRect();
      if (!rect.width) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.25;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const headRot = Math.max(-7, Math.min(7, (dx / 180) * 6));
      const headTx = Math.max(-3, Math.min(3, (dx / 240) * 2.5));
      const headTy = Math.max(-2.5, Math.min(2.5, (dy / 260) * 2));

      const head = mainSlot.querySelector('.g-rig-head');
      if (head) {
        head.style.transform = `translate(${headTx.toFixed(2)}px, ${headTy.toFixed(2)}px) rotate(${headRot.toFixed(2)}deg)`;
      }

      clearTimeout(cursorIdleTimer);
      cursorIdleTimer = setTimeout(() => {
        const h = mainSlot.querySelector('.g-rig-head');
        if (h) h.style.transform = 'translate(0px, 0px) rotate(0deg)';
      }, 2200);
    }, { passive: true });
  }

  function renderMainGurujiPose() {
    const slot = document.getElementById('gurujiMainSlot');
    const btn = document.getElementById('gurujiPostureBtn');
    if (!slot) return;
    slot.dataset.pose = gurujiPosture;
    slot.innerHTML = buildGurujiSvg('main_' + gurujiPosture, gurujiPosture);
    if (btn) {
      btn.textContent = gurujiPosture === 'stand' ? '🪑' : '🧍';
      btn.title = gurujiPosture === 'stand' ? 'Baitha dein (Crossed-Leg Sit)' : 'Khada karein (Stand)';
    }
  }

  function toggleGurujiPosture() {
    gurujiPosture = gurujiPosture === 'stand' ? 'sit' : 'stand';
    renderMainGurujiPose();
    if (typeof window.showToast === 'function') {
      window.showToast(gurujiPosture === 'sit' ? '🪑 Guruji aaram se baith gaye!' : '🧍 Guruji khade ho gaye!', 'success');
    }
  }

  function alignGurujiBubbleSide() {
    const comp = document.getElementById('gurujiCompanion');
    const tail = document.getElementById('gurujiBubbleTail');
    if (!comp) return;
    const rect = comp.getBoundingClientRect();
    const onLeftHalf = (rect.left + rect.width / 2) < (window.innerWidth / 2);
    comp.classList.toggle('items-start', onLeftHalf);
    comp.classList.toggle('items-end', !onLeftHalf);
    if (tail) {
      tail.style.left = onLeftHalf ? '28px' : 'auto';
      tail.style.right = onLeftHalf ? 'auto' : '32px';
    }
  }

  function positionGurujiForTab(tab) {
    if (gurujiUserDragged || gurujiMinimized) return;
    const comp = document.getElementById('gurujiCompanion');
    if (!comp) return;
    const isMobile = window.innerWidth < 768;
    const w = comp.offsetWidth || 120;
    const h = comp.offsetHeight || 120;
    const bottomOffset = isMobile ? 86 : 22;
    const rightX = Math.max(12, window.innerWidth - w - 14);
    const leftX = 12;

    if (tab === 'pyq') {
      gurujiPosture = 'sit';
      comp.style.left = `${leftX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset)}px`;
    } else if (tab === 'dpp') {
      gurujiPosture = 'stand';
      comp.style.left = `${rightX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset - 24)}px`;
    } else if (tab === 'saved') {
      gurujiPosture = 'sit';
      comp.style.left = `${leftX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset - 14)}px`;
    } else {
      gurujiPosture = 'stand';
      comp.style.left = `${rightX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset)}px`;
    }
    comp.style.right = 'auto';
    comp.style.bottom = 'auto';
    renderMainGurujiPose();
    alignGurujiBubbleSide();
  }

  function setupGurujiDrag() {
    const comp = document.getElementById('gurujiCompanion');
    const handle = document.getElementById('gurujiAvatarWrap');
    if (!comp || !handle) return;

    let startX = 0, startY = 0, origLeft = 0, origTop = 0, dragging = false, moved = false;

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const pt = e.touches ? e.touches[0] : e;
      const rect = comp.getBoundingClientRect();
      startX = pt.clientX;
      startY = pt.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      dragging = true;
      moved = false;
      comp.style.left = `${origLeft}px`;
      comp.style.top = `${origTop}px`;
      comp.style.right = 'auto';
      comp.style.bottom = 'auto';
      comp.classList.add('guruji-dragging');
    };

    const onMove = (e) => {
      if (!dragging) return;
      const pt = e.touches ? e.touches[0] : e;
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      if (e.cancelable) e.preventDefault();
      const maxLeft = Math.max(8, window.innerWidth - comp.offsetWidth - 8);
      const maxTop = Math.max(68, window.innerHeight - comp.offsetHeight - 8);
      comp.style.left = `${Math.max(8, Math.min(maxLeft, origLeft + dx))}px`;
      comp.style.top = `${Math.max(68, Math.min(maxTop, origTop + dy))}px`;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      comp.classList.remove('guruji-dragging');
      if (moved) {
        gurujiUserDragged = true;
        alignGurujiBubbleSide();
      } else {
        onGurujiTap();
      }
    };

    handle.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    handle.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
  }

  function openGurujiBubble() {
    const bubble = document.getElementById('gurujiBubble');
    const dot = document.getElementById('gurujiUnreadDot');
    const mainSlot = document.getElementById('gurujiMainSlot');
    const badge = document.getElementById('gurujiBubbleBadge');
    const title = document.getElementById('gurujiBubbleTitle');
    const text = document.getElementById('gurujiBubbleText');
    if (badge) badge.textContent = GURUJI_LATEST_UPDATE.badge;
    if (title) title.textContent = GURUJI_LATEST_UPDATE.title;
    if (text) text.textContent = GURUJI_LATEST_UPDATE.text;
    if (gurujiMinimized) toggleGurujiMinimize();
    alignGurujiBubbleSide();
    if (bubble) {
      bubble.classList.remove('hidden');
      bubble.classList.remove('guruji-bubble-anim');
      void bubble.offsetWidth;
      bubble.classList.add('guruji-bubble-anim');
    }
    if (dot) dot.classList.add('hidden');
    if (mainSlot) {
      mainSlot.classList.add('guruji-talking');
      clearTimeout(gurujiTalkTimer);
      gurujiTalkTimer = setTimeout(() => mainSlot.classList.remove('guruji-talking'), 2000);
    }
  }

  function closeGurujiBubble() {
    const bubble = document.getElementById('gurujiBubble');
    const mainSlot = document.getElementById('gurujiMainSlot');
    if (bubble) bubble.classList.add('hidden');
    if (mainSlot) mainSlot.classList.remove('guruji-talking');
  }

  function onGurujiTap() {
    const bubble = document.getElementById('gurujiBubble');
    if (bubble && !bubble.classList.contains('hidden')) closeGurujiBubble();
    else openGurujiBubble();
  }

  function showGurujiUpdateOnce() {
    if (localStorage.getItem(GURUJI_SEEN_KEY) === GURUJI_UPDATE_VERSION) return;
    localStorage.setItem(GURUJI_SEEN_KEY, GURUJI_UPDATE_VERSION);
    openGurujiBubble();
  }

  function toggleGurujiMinimize() {
    gurujiMinimized = !gurujiMinimized;
    const avatarWrap = document.getElementById('gurujiAvatarWrap');
    const ctrlCol = document.getElementById('gurujiControlsCol');
    const miniPill = document.getElementById('gurujiMiniPill');
    if (gurujiMinimized) {
      closeGurujiBubble();
      avatarWrap.classList.add('hidden');
      ctrlCol.classList.add('hidden');
      miniPill.classList.remove('hidden');
      miniPill.classList.add('inline-flex');
    } else {
      avatarWrap.classList.remove('hidden');
      ctrlCol.classList.remove('hidden');
      miniPill.classList.add('hidden');
      miniPill.classList.remove('inline-flex');
    }
  }

  function setGurujiCompanionVisibility(visible) {
    const comp = document.getElementById('gurujiCompanion');
    if (comp) comp.classList.toggle('hidden', !visible);
  }

  function initGurujiMascots() {
    injectMascotStyles();
    document.querySelectorAll('.guruji-slot').forEach((slot, idx) => {
      const pose = slot.dataset.pose || 'stand';
      slot.innerHTML = buildGurujiSvg('g' + idx, pose);
      if (slot.dataset.talk === 'true') slot.classList.add('guruji-talking');
    });
    renderMainGurujiPose();
    setupGurujiDrag();
    setupCursorTracking();
    positionGurujiForTab('home');

    const seen = localStorage.getItem(GURUJI_SEEN_KEY) === GURUJI_UPDATE_VERSION;
    const dot = document.getElementById('gurujiUnreadDot');
    if (dot) dot.classList.toggle('hidden', seen);
  }

  window.initGurujiMascots = initGurujiMascots;
  window.showGurujiUpdateOnce = showGurujiUpdateOnce;
  window.openGurujiBubble = openGurujiBubble;
  window.closeGurujiBubble = closeGurujiBubble;
  window.toggleGurujiPosture = toggleGurujiPosture;
  window.toggleGurujiMinimize = toggleGurujiMinimize;
  window.positionGurujiForTab = positionGurujiForTab;
  window.setGurujiCompanionVisibility = setGurujiCompanionVisibility;
})();
