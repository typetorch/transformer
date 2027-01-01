// Types that are used many times inside one guard. Written out at every use, `Level14` is 2^14 copies of `Level0`: the
// transformer hoists the shared types of such a guard into locals. `small` stays written out.
import { t as t } from "@rbxts/t";
import { createNetwork } from "@typetorch/framework";
interface Level0 {
    value: number;
}
interface Level1 {
    a: Level0;
    b: Level0;
}
interface Level2 {
    a: Level1;
    b: Level1;
}
interface Level3 {
    a: Level2;
    b: Level2;
}
interface Level4 {
    a: Level3;
    b: Level3;
}
interface Level5 {
    a: Level4;
    b: Level4;
}
interface Level6 {
    a: Level5;
    b: Level5;
}
interface Level7 {
    a: Level6;
    b: Level6;
}
interface Level8 {
    a: Level7;
    b: Level7;
}
interface Level9 {
    a: Level8;
    b: Level8;
}
interface Level10 {
    a: Level9;
    b: Level9;
}
interface Level11 {
    a: Level10;
    b: Level10;
}
interface Level12 {
    a: Level11;
    b: Level11;
}
interface Level13 {
    a: Level12;
    b: Level12;
}
interface Level14 {
    a: Level13;
    b: Level13;
}
interface Small {
    at: Vector3;
    from?: Vector3;
}
interface Events {
    shared: {
        large(level: Level14, again: Level13): void;
        small(a: Small, b: Small, list: Small[]): void;
    };
}
const dedup = t["interface"]({
    "a": t["interface"]({
        "a": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            })
        }),
        "b": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            })
        })
    }),
    "b": t["interface"]({
        "a": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            })
        }),
        "b": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "value": t["number"]
                }),
                "b": t["interface"]({
                    "value": t["number"]
                })
            })
        })
    })
});
const dedup_1 = t["interface"]({
    "a": t["interface"]({
        "a": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            })
        }),
        "b": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            })
        })
    }),
    "b": t["interface"]({
        "a": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            })
        }),
        "b": t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": dedup,
                    "b": dedup
                }),
                "b": t["interface"]({
                    "a": dedup,
                    "b": dedup
                })
            })
        })
    })
});
export const sharedGuards = createNetwork<Events, {}>({ "shared": { "large": t["strictArray"](t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    }),
                    "b": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    })
                }),
                "b": t["interface"]({
                    "a": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    }),
                    "b": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    })
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    }),
                    "b": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    })
                }),
                "b": t["interface"]({
                    "a": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    }),
                    "b": t["interface"]({
                        "a": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        }),
                        "b": t["interface"]({
                            "a": dedup_1,
                            "b": dedup_1
                        })
                    })
                })
            })
        }), t["interface"]({
            "a": t["interface"]({
                "a": t["interface"]({
                    "a": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    }),
                    "b": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    })
                }),
                "b": t["interface"]({
                    "a": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    }),
                    "b": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    })
                })
            }),
            "b": t["interface"]({
                "a": t["interface"]({
                    "a": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    }),
                    "b": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    })
                }),
                "b": t["interface"]({
                    "a": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    }),
                    "b": t["interface"]({
                        "a": dedup_1,
                        "b": dedup_1
                    })
                })
            })
        })) as never, "small": t["strictArray"](t["interface"]({
            "at": t["Vector3"],
            "from": t["optional"](t["Vector3"])
        }), t["interface"]({
            "at": t["Vector3"],
            "from": t["optional"](t["Vector3"])
        }), t["array"](t["interface"]({
            "at": t["Vector3"],
            "from": t["optional"](t["Vector3"])
        }))) as never } as never } as never, {} as never);
