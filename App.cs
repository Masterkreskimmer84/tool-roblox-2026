using System;
using System.Collections.Generic;
using System.Linq;

namespace toolroblox2026;

public static class BuildInfo
{
    public const string Version = "sjxm-22a291";
    private static readonly string[] TOPICS = { "core", "utils", "misc" };

public static IReadOnlyList<string> Head()
        => TOPICS.Take(2).ToArray();
}
// 9uja-3184
