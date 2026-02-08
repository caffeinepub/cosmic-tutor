import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  public type QuizAttempt = {
    topic : Text;
    score : Nat;
    timestamp : Time.Time;
  };

  module QuizAttempt {
    public func compare(a : QuizAttempt, b : QuizAttempt) : Order.Order {
      switch (Text.compare(a.topic, b.topic)) {
        case (#equal) { Nat.compare(a.score, b.score) };
        case (order) { order };
      };
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let userQuizData = Map.empty<Principal, [QuizAttempt]>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func recordQuizAttempt(topic : Text, score : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can record quiz attempts");
    };

    let newAttempt : QuizAttempt = {
      topic;
      score;
      timestamp = Time.now();
    };

    let existingAttempts = switch (userQuizData.get(caller)) {
      case (?attempts) { attempts };
      case (null) { [] };
    };

    userQuizData.add(caller, [newAttempt].concat(existingAttempts));
  };

  public query ({ caller }) func getUserQuizProgress() : async [QuizAttempt] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get quiz progress");
    };
    switch (userQuizData.get(caller)) {
      case (?attempts) { attempts.sort() };
      case (null) { [] };
    };
  };

  public query ({ caller }) func getBestScoresPerTopic() : async [(Text, Nat)] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get best scores");
    };
    switch (userQuizData.get(caller)) {
      case (null) { [] };
      case (?attempts) {
        let topicMap = Map.empty<Text, Nat>();
        attempts.forEach(
          func(attempt) {
            switch (topicMap.get(attempt.topic)) {
              case (?existingScore) {
                if (attempt.score > existingScore) {
                  topicMap.add(attempt.topic, attempt.score);
                };
              };
              case (null) {
                topicMap.add(attempt.topic, attempt.score);
              };
            };
          }
        );
        topicMap.entries().toArray();
      };
    };
  };
};
